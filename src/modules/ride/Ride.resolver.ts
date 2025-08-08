import { Query, Ctx, Resolver, Authorized, Mutation, Arg } from "type-graphql";
import { Ride } from "./Ride.type";
import { Context } from "../../shared/Context";
import { RideInput } from "./RideInput";

const cacheKey = "allRides";

@Resolver()
export class RideResolver {
  @Query(() => [Ride], { nullable: true })
  async rides(@Ctx() ctx: Context): Promise<Ride[]> {
    const cachedRides = await ctx.redis.get(cacheKey);

    if (cachedRides) {
      return JSON.parse(cachedRides);
    }

    const rides = await ctx.prisma.ride.findMany({
      omit: {
        ownerId: true,
      },
      include: {
        owner: true,
      },
    });

    await ctx.redis.set(cacheKey, JSON.stringify(rides), "EX", 600);

    return rides;
  }

  @Authorized()
  @Query(() => [Ride], { nullable: true })
  async ownedRides(@Ctx() ctx: Context): Promise<Ride[]> {
    return ctx.prisma.ride.findMany({
      where: {
        ownerId: ctx.user.userId,
      },
      omit: {
        ownerId: true,
      },
      include: {
        owner: true,
      },
    });
  }

  @Authorized()
  @Mutation(() => Ride)
  async createRide(
    @Arg("input") input: RideInput,
    @Ctx() ctx: Context
  ): Promise<Ride> {
    const createdRide = await ctx.prisma.ride.create({
      data: { ...input, ownerId: ctx.user.userId },
      include: {
        owner: true,
      },
    });

    return createdRide;
  }
}
