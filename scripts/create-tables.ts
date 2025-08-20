import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { User } from '../src/users/entities/user.entity';
import { Task } from '../src/tasks/entities/task.entity';

dotenv.config();

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT as string),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [User, Task],
  synchronize: true,
  logging: true,
});

async function createTables() {
  try {
    console.log('Connecting to database...');
    await dataSource.initialize();
    
    console.log('All tables created/updated successfully!');
    
  } catch (error) {
    console.error('Error creating tables:', error.message);
    process.exit(1);
  } finally {
    await dataSource.destroy();
    console.log('Database connection closed.');
  }
}

console.log('Creating database tables...');
createTables().catch((error) => {
  console.error('Script failed:', error);
  process.exit(1);
});
