import { IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TaskStatus } from '../entities/task.entity';

export class CreateTaskDto {
  @ApiProperty({ example: 'Learn NestJS' })
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Complete the tutorial and build a CRUD API' })
  @IsNotEmpty()
  description: string;

  @ApiProperty({ enum: TaskStatus, required: false })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}
