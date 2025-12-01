import express from 'express';
import { followUser, unfollowUser, getFollowers, getFollowing } from '../controllers/followController';
import { auth } from '../middleware/auth';

const router = express.Router();

router.post('/follow', auth, followUser);
router.post('/unfollow', auth, unfollowUser);
router.get('/:userId/followers', auth, getFollowers);
router.get('/:userId/following', auth, getFollowing);

export default router;
