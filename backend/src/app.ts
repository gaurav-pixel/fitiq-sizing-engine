import express from 'express';
import cors from 'cors';
import routes from './routes';
import { errorHandler } from './middlewares/errorHandler';

import { recommendController } from './controllers/recommend.controller';

const app = express();

// Enable Cross-Origin Resource Sharing
app.use(cors());

// Parse incoming requests with JSON payloads
app.use(express.json({ limit: '50mb' }));

// Support exact path: POST /api/explain-recommendation (Feature 1)
app.post('/api/explain-recommendation', recommendController.explainRecommendation);

// API base routing path
app.use('/api/v1', routes);

// Global Error Handler Middleware
app.use(errorHandler);

export default app;
