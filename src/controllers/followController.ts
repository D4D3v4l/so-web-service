import { Request, Response } from 'express';
import Follow from '../models/Follow';

interface AuthRequest extends Request {
  user?: any;
}

export const followUser = async (req: AuthRequest, res: Response) => {
  const { followingId } = req.body;
  const followerId = req.user.user.id;

  if (followerId === followingId) {
    return res.status(400).json({ message: 'You cannot follow yourself' });
  }

  try {
    const existingFollow = await Follow.findOne({
      follower: followerId,
      following: followingId,
    });

    if (existingFollow) {
      return res.status(400).json({ message: 'You are already following this user' });
    }

    const newFollow = new Follow({
      follower: followerId,
      following: followingId,
    });

    await newFollow.save();
    res.json({ message: 'Followed successfully' });
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};

export const unfollowUser = async (req: AuthRequest, res: Response) => {
  const { followingId } = req.body;
  const followerId = req.user.user.id;

  try {
    const deletedFollow = await Follow.findOneAndDelete({
      follower: followerId,
      following: followingId,
    });

    if (!deletedFollow) {
      return res.status(400).json({ message: 'You are not following this user' });
    }

    res.json({ message: 'Unfollowed successfully' });
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};

export const getFollowers = async (req: Request, res: Response) => {
  try {
    const followers = await Follow.find({ following: req.params.userId }).populate('follower', 'username profilePicture');
    res.json(followers);
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};

export const getFollowing = async (req: Request, res: Response) => {
  try {
    const following = await Follow.find({ follower: req.params.userId }).populate('following', 'username profilePicture');
    res.json(following);
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
};
