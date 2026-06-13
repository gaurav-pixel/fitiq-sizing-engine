import { Pool } from 'pg';
import { config } from './config';

// Create a new pool using database configurations
export const pool = new Pool({
  user: config.db.user,
  password: config.db.password,
  host: config.db.host,
  port: config.db.port,
  database: config.db.database,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client', err);
});

export const db = {
  query: (text: string, params?: any[]) => pool.query(text, params),
};
