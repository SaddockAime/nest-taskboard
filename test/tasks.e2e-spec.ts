import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppModule } from '../src/app.module';
import { User } from '../src/users/entities/user.entity';
import { Task, TaskStatus } from '../src/tasks/entities/task.entity';

describe('Tasks E2E', () => {
  let app: INestApplication;
  let authToken: string;

  beforeAll(async () => {
    // Set test environment
    process.env.NODE_ENV = 'test';
    process.env.JWT_SECRET = 'test-secret';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideModule(TypeOrmModule)
      .useModule(
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [User, Task],
          synchronize: true,
          dropSchema: true,
        }),
      )
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    // Create test user
    const signupResponse = await request(app.getHttpServer())
      .post('/auth/signup')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      });

    // Accept either 201 (new user) or 409 (user exists)
    expect([201, 409]).toContain(signupResponse.status);

    // Login to get auth token
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123',
      })
      .expect(201);

    authToken = (loginResponse.body as { accessToken: string }).accessToken;
  });

  afterAll(async () => {
    await app.close();
  });

  it('/tasks (POST) should create a task', async () => {
    const createTaskDto = {
      title: 'Test Task',
      description: 'Test Description',
    };

    const response = await request(app.getHttpServer())
      .post('/tasks')
      .set('Authorization', `Bearer ${authToken}`)
      .send(createTaskDto)
      .expect(201);

    expect((response.body as { title: string }).title).toBe(
      createTaskDto.title,
    );
    expect((response.body as { status: TaskStatus }).status).toBe(
      TaskStatus.PENDING,
    );
  });

  it('/tasks (POST) should fail without authentication', async () => {
    await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: 'Test', description: 'Test' })
      .expect(401);
  });
});
