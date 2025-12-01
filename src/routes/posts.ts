import express from 'express';
import { createPost, getPosts, getPostById, updatePost, deletePost } from '../controllers/postController';
import { auth } from '../middleware/auth';

const router = express.Router();

router.post('/', auth, createPost);
router.get('/', auth, getPosts);
router.get('/:id', auth, getPostById);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);

export default router;
