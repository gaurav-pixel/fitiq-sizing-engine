import express from 'express';
import cors from 'cors';
import routes from './routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// Enable Cross-Origin Resource Sharing
app.use(cors());

// Parse incoming requests with JSON payloads
app.use(express.json());

// API base routing path
app.use('/api/v1', routes);

// Global Error Handler Middleware
app.use(errorHandler);

export default app;
