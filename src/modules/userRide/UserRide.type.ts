import { ObjectType, Field, ID } from "type-graphql";
import { User } from "../user/User.type";
import { Ride } from "../ride/Ride.type";

@ObjectType()
export class UserRide {
  @Field(() => ID)
  rideId: string;

  @Field(() => ID)
  userId: string;

  @Field(() => Date)
  subscriptionDate: Date;

  @Field(() => User)
  user: User;

  @Field(() => Ride)
  ride: Ride;
}
