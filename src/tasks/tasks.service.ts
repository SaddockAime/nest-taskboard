import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { User } from '../users/entities/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto, user: User): Promise<Task> {
    const existingTask = await this.tasksRepository.findOne({
      where: {
        title: createTaskDto.title,
        userId: user.id,
      },
    });

    if (existingTask) {
      throw new ConflictException('You already have a task with this title');
    }

    const task = this.tasksRepository.create({
      ...createTaskDto,
      userId: user.id,
    });
    return this.tasksRepository.save(task);
  }

  async findUserTasks(user: User, page: number = 1, limit: number = 10) {
    const [tasks, total] = await this.tasksRepository.findAndCount({
      where: { userId: user.id },
      relations: ['user'],
      skip: (page - 1) * limit,
      take: limit,
      order: { title: 'ASC' },
    });

    return {
      tasks,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    };
  }

  async findOne(id: string, user: User): Promise<Task> {
    const task = await this.tasksRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    if (task.userId !== user.id) {
      throw new ForbiddenException('You can only access your own tasks');
    }

    return task;
  }

  async update(
    id: string,
    updateTaskDto: UpdateTaskDto,
    user: User,
  ): Promise<Task> {
    const task = await this.findOne(id, user);
    Object.assign(task, updateTaskDto);
    return this.tasksRepository.save(task);
  }

  async remove(id: string, user: User): Promise<void> {
    const task = await this.findOne(id, user);
    await this.tasksRepository.remove(task);
  }
}
