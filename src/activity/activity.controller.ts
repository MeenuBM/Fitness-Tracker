import { Controller, Post, Get, Body, Param, ParseIntPipe, Query } from "@nestjs/common";
import { ActivityService } from "./activity.service";

@Controller("activities")
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Post(":userId")
  create(
    @Param("userId",ParseIntPipe) userId: number,
    @Body() body: { name: string; duration: number },
  ) {
    return this.activityService.create(userId, body);
  }

  @Get(":userId")
  findByUser(@Param("userId") userId: number) {
    return this.activityService.findByUser(userId);
  }
  @Get(':by-date/:userId')
async getActivitiesByDate(
  @Param('userId') userId: number,
  @Query('date') date?: string
) {
  const queryDate = date ? new Date(date) : new Date();
  const start = new Date(queryDate);
  start.setHours(0, 0, 0, 0);
  const end = new Date(queryDate);
  end.setHours(23, 59, 59, 999);

  return this.activityService.findByUserAndDate(userId, start, end);
}
  @Get("weekly-summary/:userId")
  async getWeeklySummary(@Param("userId") userId: number) {
 const now = new Date();
  const startOfWeek = new Date();
  startOfWeek.setDate(now.getDate() - now.getDay()); // Sunday
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date();
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return this.activityService.getWeeklySummary(userId, startOfWeek, endOfWeek);
  }
  
}
