import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TasksService } from './tasks.service';
import { Task, TaskStatus } from './entities/task.entity';
import { User } from '../users/entities/user.entity';
import { NotFoundException, ForbiddenException } from '@nestjs/common';

describe('TasksService', () => {
  let service: TasksService;

  const mockUser: User = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'hashedpassword',
    tasks: [],
  };

  const mockTask: Task = {
    id: '550e8400-e29b-41d4-a716-446655440001',
    title: 'Test Task',
    description: 'Test Description',
    status: TaskStatus.PENDING,
    userId: '550e8400-e29b-41d4-a716-446655440000',
    user: mockUser,
  };

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findAndCount: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new task', async () => {
      const createTaskDto = {
        title: 'New Task',
        description: 'New Description',
      };

      mockRepository.create.mockReturnValue({
        ...createTaskDto,
        userId: mockUser.id,
      });
      mockRepository.save.mockResolvedValue({
        ...createTaskDto,
        id: '550e8400-e29b-41d4-a716-446655440002',
        userId: mockUser.id,
      });

      const result = await service.create(createTaskDto, mockUser);

      expect(mockRepository.create).toHaveBeenCalledWith({
        ...createTaskDto,
        userId: mockUser.id,
      });
      expect(result.userId).toBe(mockUser.id);
    });
  });

  describe('findOne', () => {
    it('should return a task when user owns it', async () => {
      mockRepository.findOne.mockResolvedValue(mockTask);

      const result = await service.findOne(mockTask.id, mockUser);

      expect(result).toEqual(mockTask);
    });

    it('should throw NotFoundException when task does not exist', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(
        service.findOne('550e8400-e29b-41d4-a716-446655440999', mockUser),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw ForbiddenException when user does not own task', async () => {
      const otherUserTask = {
        ...mockTask,
        userId: '550e8400-e29b-41d4-a716-446655440998',
      };
      mockRepository.findOne.mockResolvedValue(otherUserTask);

      await expect(service.findOne(mockTask.id, mockUser)).rejects.toThrow(
        ForbiddenException,
      );
    });
  });
});
