import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  const mockUser: User = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'hashedpassword',
    tasks: [],
  };

  const mockUsersService = {
    updateProfile: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getProfile', () => {
    it('should return current user profile', () => {
      const result = controller.getProfile(mockUser);

      expect(result).toEqual({
        id: mockUser.id,
        name: mockUser.name,
        email: mockUser.email,
      });
    });
  });

  describe('updateProfile', () => {
    it('should update current user profile', async () => {
      const updateUserDto = {
        name: 'Jane Doe',
        email: 'jane@example.com',
      };

      const updatedUser = { ...mockUser, ...updateUserDto };
      mockUsersService.updateProfile.mockResolvedValue(updatedUser);

      const result = await controller.updateProfile(mockUser, updateUserDto);

      expect(mockUsersService.updateProfile).toHaveBeenCalledWith(
        mockUser.id,
        updateUserDto,
      );
      expect(result).toEqual(updatedUser);
    });
  });

  describe('deleteAccount', () => {
    it('should delete current user account', async () => {
      mockUsersService.remove.mockResolvedValue(undefined);

      await controller.deleteAccount(mockUser);

      expect(mockUsersService.remove).toHaveBeenCalledWith(mockUser.id);
    });
  });
});
