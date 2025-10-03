import { TypeOrmModule } from "@nestjs/typeorm";
import { Activity } from "src/activity/activity.entity";
import { User } from "./user.entity";
import { UsersService } from "./users.service";
import { UsersController } from "./users.controller";
import { Module } from "@nestjs/common";


@Module({
  imports: [TypeOrmModule.forFeature([Activity, User])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UserModule {}