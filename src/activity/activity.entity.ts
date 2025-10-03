import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from "typeorm";
import { User } from "../users/user.entity";

@Entity()
export class Activity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  duration: number; 

  @Column({ type: "date", default: () => 'CURRENT_DATE' })
  date: string;

  @ManyToOne(() => User, (user) => user.activities)
  user: User;

    @CreateDateColumn() 
  createdAt: Date;
}
