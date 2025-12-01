import express from 'express';
import { createComment, getCommentsByPost, deleteComment } from '../controllers/commentController';
import { auth } from '../middleware/auth';

const router = express.Router();

router.post('/', auth, createComment);
router.get('/post/:postId', auth, getCommentsByPost);
router.delete('/:id', auth, deleteComment);

export default router;
