import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  GeminiConfigError,
  GeminiValidationError,
  getConfiguredGeminiApiKey,
  isGeminiConfigured,
  runAiCitizenAdvisor,
  runAiEarlyWarningAnalysis,
} from './server/geminiService.ts';
import type { AiCitizenAdvisorRequest, AiEarlyWarningRequest } from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Lightweight health endpoint (no secret leakage)
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      aiConfigured: isGeminiConfigured(),
    });
  });

  // Feature 1: AI Citizen Advisor
  app.post('/api/ai/advisor', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body = req.body as AiCitizenAdvisorRequest;
      if (!body || typeof body !== 'object') {
        throw new GeminiValidationError('Invalid request body.');
      }
      const result = await runAiCitizenAdvisor(body);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  // Feature 2: AI Early Warning Verification Analyst
  app.post('/api/ai/early-warning', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body = req.body as AiEarlyWarningRequest;
      if (!body || typeof body !== 'object') {
        throw new GeminiValidationError('Invalid request body.');
      }
      const result = await runAiEarlyWarningAnalysis(body);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  // Centralized API error handler
  app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof GeminiValidationError || err instanceof GeminiConfigError) {
      res.status(err.statusCode).json({
        error: err.message,
        code: err.code,
      });
      return;
    }

    const rawMessage =
      err instanceof Error && err.message
        ? err.message
        : 'Unable to reach Gemini AI service right now. Please try again.';
    const configuredKey = getConfiguredGeminiApiKey();
    let safeMessage = rawMessage.replace(/([?&]key=)[^&\s]+/gi, '$1[REDACTED]');
    if (configuredKey) {
      safeMessage = safeMessage.split(configuredKey).join('[REDACTED]');
    }
    const status =
      typeof (err as { status?: unknown })?.status === 'number' &&
      (err as { status: number }).status >= 400 &&
      (err as { status: number }).status < 600
        ? (err as { status: number }).status
        : 502;

    console.error('[SEVAPATH AI Error]', status, safeMessage);
    res.status(status).json({
      error: safeMessage,
      code: 'GEMINI_UPSTREAM_ERROR',
    });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(500).send('Production build missing. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SEVAPATH server running on http://0.0.0.0:${PORT} (${IS_PRODUCTION ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SEVAPATH server:', err);
  process.exit(1);
});
