import { Resolver, Query, Mutation, Arg, Ctx, Authorized } from "type-graphql";
import { User } from "./User.type";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Context } from "../../shared/Context";

@Resolver()
export class UserResolver {
  @Authorized()
  @Query(() => User, { nullable: true })
  async me(@Ctx() ctx: Context): Promise<User | null> {
    return ctx.prisma.user.findFirst({
      where: {
        id: ctx.user.userId,
      },
      include: {
        ownedRides: true,
      },
    });
  }

  @Mutation(() => User)
  async createUser(
    @Arg("name") name: string,
    @Arg("email") email: string,
    @Arg("password") password: string,
    @Ctx() ctx: Context
  ): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      name,
      email,
      password: hashedPassword,
    };

    const createdUser = ctx.prisma.user.create({
      data: newUser,
    });

    return createdUser;
  }

  @Mutation(() => String)
  async login(
    @Arg("email") email: string,
    @Arg("password") password: string,
    @Ctx() ctx: Context
  ): Promise<string> {
    const user = await ctx.prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (!user) {
      throw new Error("Wrong email or password");
    }

    const isPasswordRight = await bcrypt.compare(password, user.password);

    if (!isPasswordRight) {
      throw new Error("Wrong email or password");
    }

    const payload = {
      userId: user.id,
      name: user.name,
      email: user.email,
    };

    const SECRET_KEY = process.env.JWT_SECRET || "";

    const token = jwt.sign(payload, SECRET_KEY, {
      expiresIn: "1d", // 1 day
    });

    return token;
  }
}
