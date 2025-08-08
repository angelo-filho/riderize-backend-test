import { Field, Int, ObjectType } from "type-graphql";
import { User } from "../user/User.type";

@ObjectType()
export class Ride {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field()
  startDate: Date;

  @Field()
  startDateRegistration: Date;

  @Field()
  endDateRegistration: Date;

  @Field(() => String, { nullable: true })
  additionalInformation: string | null;

  @Field()
  startPlace: string;

  @Field(() => Int, { nullable: true })
  participantsLimit: number | null;

  @Field()
  owner: User;
}
