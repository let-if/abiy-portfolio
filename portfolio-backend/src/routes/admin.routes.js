import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import * as r from '../controllers/resources.js';
import { getProfile, updateProfile } from '../controllers/profile.controller.js';
import { listSections, updateSection, reorderSections } from '../controllers/section.controller.js';
import { getSettings, setSetting, deleteSetting } from '../controllers/settings.controller.js';
import { listMessages, setRead, deleteMessage } from '../controllers/message.controller.js';
import { uploadFile, listMedia, deleteMedia } from '../controllers/media.controller.js';
import { getDashboard } from '../controllers/dashboard.controller.js';

const router = Router();
router.use(requireAuth, requireAdmin);

router.get('/dashboard', getDashboard);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);

router.get('/sections', listSections);
router.put('/sections/reorder', reorderSections);
router.patch('/sections/:id', updateSection);

router.get('/settings', getSettings);
router.put('/settings/:key', setSetting);
router.delete('/settings/:key', deleteSetting);

router.get('/messages', listMessages);
router.patch('/messages/:id', setRead);
router.delete('/messages/:id', deleteMessage);

router.get('/media', listMedia);
router.post('/media', upload.single('file'), uploadFile);
router.delete('/media/:id', deleteMedia);

// Standard CRUD: GET/POST /x, PUT /x/reorder, GET/PATCH/PUT/DELETE /x/:id
const resources = {
  'social-links': r.socialLinks,
  stats: r.stats,
  skills: r.skills,
  projects: r.projects,
  experiences: r.experiences,
  education: r.education,
  achievements: r.achievements,
  certifications: r.certifications,
  publications: r.publications,
};

for (const [path, c] of Object.entries(resources)) {
  router.get(`/${path}`, c.list);
  router.post(`/${path}`, c.create);
  router.put(`/${path}/reorder`, c.reorder);
  router.get(`/${path}/:id`, c.get);
  router.patch(`/${path}/:id`, c.update);
  router.put(`/${path}/:id`, c.update);
  router.delete(`/${path}/:id`, c.remove);
}

export default router;
