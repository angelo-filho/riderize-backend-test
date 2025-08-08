import { RideResolver } from "../modules/ride/Ride.resolver";
import { UserResolver } from "../modules/user/User.resolver";
import { UserRideResolver } from "../modules/userRide/UserRide.resolver";

export const resolvers = [
  UserResolver,
  RideResolver,
  UserRideResolver,
] as const;
