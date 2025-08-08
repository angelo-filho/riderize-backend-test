import { Min, MinDate, MinLength } from "class-validator";
import dayjs from "dayjs";
import { InputType, Field, Int } from "type-graphql";

@InputType()
export class RideInput {
  @Field()
  @MinLength(1)
  name: string;

  @Field()
  startDate: Date;

  @Field()
  startDateRegistration: Date;

  @Field()
  endDateRegistration: Date;

  @Field({ nullable: true })
  additionalInformation?: string;

  @Field()
  startPlace: string;

  @Field(() => Int, { nullable: true })
  @Min(1)
  participantsLimit?: number;
}
