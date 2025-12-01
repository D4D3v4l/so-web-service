import { Request, Response } from 'express';
import Like from '../models/Like';

interface AuthRequest extends Request {
  user?: any;
}

export const toggleLike = async (req: AuthRequest, res: Response) => {
  const { postId, commentId } = req.body;
  const userId = req.user.user.id;

  try {
    // Check if like already exists
    const existingLike = await Like.findOne({
      user: userId,
      post: postId,
      comment: commentId,
    });

    if (existingLike) {
      // Unlike
      await Like.findByIdAndDelete(existingLike._id);
      return res.json({ message: 'Unliked' });
    } else {
      // Like
      const newLike = new Like({
        user: userId,
        post: postId,
        comment: commentId,
      });
      await newLike.save();
      return res.json({ message: 'Liked' });
    }
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};

export const getLikes = async (req: Request, res: Response) => {
  const { postId, commentId } = req.query;
  try {
    const query: any = {};
    if (postId) query.post = postId;
    if (commentId) query.comment = commentId;

    const likes = await Like.find(query).populate('user', 'username profilePicture');
    res.json(likes);
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};
