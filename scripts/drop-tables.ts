import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT as string),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
});

async function dropTables() {
  try {
    console.log('Connecting to database...');
    await dataSource.initialize();

    await dataSource.query('DROP TABLE IF EXISTS "task" CASCADE');
    
    await dataSource.query('DROP TABLE IF EXISTS "user" CASCADE');
    
    // Drop any other tables if they exist
    await dataSource.query('DROP TABLE IF EXISTS "migrations" CASCADE');

    console.log('All tables dropped successfully!');

  } catch (error) {
    console.error('Error dropping tables:', error.message);
    process.exit(1);
  } finally {
    await dataSource.destroy();
    console.log('Database connection closed.');
  }
}

dropTables().catch((error) => {
  console.error('Script failed:', error);
  process.exit(1);
});
