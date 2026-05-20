require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { env } = require('./config/env');

// Fail fast if Supabase env vars are missing
env.supabaseUrl;
env.supabaseAnonKey;
env.supabaseServiceRoleKey;

const { errorHandler } = require('./middleware/errorHandler');
const { optionalAuth } = require('./middleware/optionalAuth');
const healthRouter = require('./routes/health');
const meRouter = require('./routes/me');
const itemsRouter = require('./routes/items');
const externalRouter = require('./routes/external');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(
  rateLimit({
    windowMs: env.rateLimitWindowMs,
    max: env.rateLimitMax,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again later' },
  })
);

app.use(healthRouter);

const apiRouter = express.Router();
apiRouter.use(optionalAuth);
apiRouter.use(meRouter);
apiRouter.use(itemsRouter);
apiRouter.use(externalRouter);

app.use('/api', apiRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use(errorHandler);

module.exports = app;
