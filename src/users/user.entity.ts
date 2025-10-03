import { Activity } from 'src/activity/activity.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;
  
  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

   @OneToMany(() => Activity, (activity) => activity.user)
  activities: Activity[];
}
