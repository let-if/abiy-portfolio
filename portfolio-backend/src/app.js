// import express from 'express';
// import cors from 'cors';
// import helmet from 'helmet';
// import morgan from 'morgan';
// import compression from 'compression';
// import cookieParser from 'cookie-parser';
// import { env, isProd } from './config/env.js';
// import routes from './routes/index.js';
// import { UPLOAD_DIR } from './middleware/upload.js';
// import { notFound, errorHandler } from './middleware/error.js';

// const app = express();

// app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
// app.use(cors({ origin: env.CLIENT_URL.split(','), credentials: true }));
// app.use(compression());
// app.use(morgan(isProd ? 'combined' : 'dev'));
// app.use(express.json({ limit: '1mb' }));
// app.use(cookieParser());

// app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));
// app.use('/api', routes);

// app.use(notFound);
// app.use(errorHandler);

// export default app;
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { env, isProd } from './config/env.js';
import routes from './routes/index.js';
import { UPLOAD_DIR } from './middleware/upload.js';
import { notFound, errorHandler } from './middleware/error.js';

const app = express();

// Render (and most hosts) sit behind a proxy: needed for correct client IPs / rate limiting
app.set('trust proxy', 1);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: env.CLIENT_URL.split(',').map((s) => s.trim()), credentials: true }));
app.use(compression());
app.use(morgan(isProd ? 'combined' : 'dev'));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));
app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
