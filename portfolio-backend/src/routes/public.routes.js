import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { getPortfolio, getProjectBySlug } from '../controllers/public.controller.js';
import { submitContact } from '../controllers/message.controller.js';

const router = Router();
const contactLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 10 });

router.get('/portfolio', getPortfolio);
router.get('/projects/:slug', getProjectBySlug);
router.post('/contact', contactLimiter, submitContact);

export default router;
