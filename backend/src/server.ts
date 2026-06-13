import app from './app';
import { config } from './config/config';

const server = app.listen(config.port, () => {
  console.log(`===============================================`);
  console.log(`🚀 FitIQ API Server is running in ${config.nodeEnv} mode`);
  console.log(`🔗 Local URL: http://localhost:${config.port}/api/v1/health`);
  console.log(`===============================================`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});
