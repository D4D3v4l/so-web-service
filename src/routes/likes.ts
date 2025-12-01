import express from 'express';
import { toggleLike, getLikes } from '../controllers/likeController';
import { auth } from '../middleware/auth';

const router = express.Router();

router.post('/', auth, toggleLike);
router.get('/', auth, getLikes);

export default router;
