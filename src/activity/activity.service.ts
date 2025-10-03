import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Between, Repository } from "typeorm";
import { Activity } from "./activity.entity";
import { User } from "../users/user.entity";

@Injectable()
export class ActivityService {
  constructor(
    @InjectRepository(Activity)
    private activityRepo: Repository<Activity>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(userId: number, activityData: { name: string; duration: number }) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new Error("User not found");

    const activity = this.activityRepo.create({
      ...activityData,
      user,
      date: new Date().toISOString().split("T")[0], 
    });

    return this.activityRepo.save(activity);
  }

  async findByUser(userId: number) {
    return this.activityRepo.find({
      where: { user: { id: userId } },
      relations: ["user"],
    });
  }

  async findByUserAndDate(userId: number, start: Date, end: Date) {
    return this.activityRepo.find({
      where: {
        user: { id: userId },
        date: Between(
          start.toISOString().split("T")[0],
          end.toISOString().split("T")[0]
        ),
      },
    });
  }

  async getWeeklySummary(userId: number, start: Date, end: Date) {
     const startDate = start.toISOString().split("T")[0];
  const endDate = end.toISOString().split("T")[0];
     const activities = await this.activityRepo.find({
      where: {
        user: { id: userId },
        date: Between(startDate, endDate),
      },
      
    }
  );console.log("Found activities:", activities);
 console.log("Start:", start.toISOString().split("T")[0]);
console.log("End:", end.toISOString().split("T")[0]);


    const summaryMap: { [key: string]: number } = {};
    

    const summaryArray = Object.entries(summaryMap).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1), 
    value,
    }));

    return summaryArray; 
  }
}
