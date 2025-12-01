import { Request, Response } from 'express';
import Comment from '../models/Comment';

interface AuthRequest extends Request {
  user?: any;
}

export const createComment = async (req: AuthRequest, res: Response) => {
  try {
    const newComment = new Comment({
      user: req.user.user.id,
      post: req.body.postId,
      content: req.body.content,
    });
    const savedComment = await newComment.save();
    res.json(savedComment);
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};

export const getCommentsByPost = async (req: Request, res: Response) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).populate('user', 'username profilePicture');
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};

export const deleteComment = async (req: Request, res: Response) => {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};
