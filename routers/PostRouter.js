import express from 'express'

import PostController from '../controllers/Post.js'
import verifyToken from '../middlewares/verify-token.js'

const router = express.Router()

router.post('/create', verifyToken, PostController.createPost);
router.patch('/update', verifyToken, PostController.updatePost);
router.delete('/delete', verifyToken, PostController.deletePost);


export default router;