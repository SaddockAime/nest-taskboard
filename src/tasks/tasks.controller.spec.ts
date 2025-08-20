import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { User } from '../users/entities/user.entity';
import { Task, TaskStatus } from './entities/task.entity';

describe('TasksController', () => {
  let controller: TasksController;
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
    userId: mockUser.id,
    user: mockUser,
  };

  const mockTasksService = {
    create: jest.fn(),
    findUserTasks: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        {
          provide: TasksService,
          useValue: mockTasksService,
        },
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new task', async () => {
      const createTaskDto = {
        title: 'New Task',
        description: 'New Description',
      };

      mockTasksService.create.mockResolvedValue(mockTask);

      const result = await controller.create(createTaskDto, mockUser);

      expect(mockTasksService.create).toHaveBeenCalledWith(
        createTaskDto,
        mockUser,
      );
      expect(result).toEqual(mockTask);
    });
  });

  describe('findMyTasks', () => {
    it('should return my tasks', async () => {
      const paginatedResult = {
        tasks: [mockTask],
        total: 1,
        totalPages: 1,
        currentPage: 1,
      };

      mockTasksService.findUserTasks.mockResolvedValue(paginatedResult);

      const result = await controller.findMyTasks(mockUser, 1, 10);

      expect(mockTasksService.findUserTasks).toHaveBeenCalledWith(
        mockUser,
        1,
        10,
      );
      expect(result).toEqual(paginatedResult);
    });
  });

  describe('findOne', () => {
    it('should return a task by id', async () => {
      mockTasksService.findOne.mockResolvedValue(mockTask);

      const result = await controller.findOne(mockTask.id, mockUser);

      expect(mockTasksService.findOne).toHaveBeenCalledWith(
        mockTask.id,
        mockUser,
      );
      expect(result).toEqual(mockTask);
    });
  });
});
