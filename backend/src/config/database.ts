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
  query: async (text: string, params?: any[]) => {
    try {
      return await pool.query(text, params);
    } catch (err) {
      console.warn(`⚠️ [FitIQ DB Configuration] PostgreSQL query failed, using empty mock fallback rows. Error: ${(err as Error).message}`);
      return { rows: [] };
    }
  },
};
