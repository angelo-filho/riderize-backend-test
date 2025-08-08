import { Resolver, Query, Mutation, Arg, Ctx, Authorized } from "type-graphql";
import { Ride } from "../ride/Ride.type";
import { Context } from "../../shared/Context";
import { UserRide } from "./UserRide.type";
import dayjs from "dayjs";

@Resolver()
export class UserRideResolver {
  @Authorized()
  @Query(() => [Ride])
  async participatedRides(@Ctx() ctx: Context): Promise<Ride[]> {
    const userRides = await ctx.prisma.userRide.findMany({
      where: {
        userId: ctx.user.userId,
      },
      include: {
        ride: {
          include: {
            owner: true,
          },
        },
      },
    });

    return userRides.map((userRide) => userRide.ride);
  }

  @Authorized()
  @Mutation(() => UserRide)
  async subscribeToRide(
    @Arg("rideId") rideId: string,
    @Ctx() ctx: Context
  ): Promise<UserRide> {
    const userId = ctx.user.userId;

    const ride = await ctx.prisma.ride.findUnique({
      where: { id: rideId },
    });

    if (!ride) {
      throw new Error("Ride not found");
    }

    const today = new Date();

    const isAfterDate = dayjs(today).isAfter(ride.endDateRegistration);

    if (isAfterDate) {
      throw new Error("Registration period has end");
    }

    if (
      ride.participantsLimit &&
      (await ctx.prisma.userRide.count({ where: { rideId } })) >=
        ride.participantsLimit
    ) {
      throw new Error(
        "The limit of participants to this ride have been reached"
      );
    }

    const newSubscription = await ctx.prisma.userRide.create({
      data: {
        userId: userId,
        rideId: rideId,
        subscriptionDate: new Date(),
      },
      include: {
        user: true,
        ride: {
          include: {
            owner: true,
          },
        },
      },
    });

    return newSubscription;
  }
}
