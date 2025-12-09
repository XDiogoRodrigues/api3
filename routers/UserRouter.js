import express from 'express'

// middleware
import verifyToken from '../middlewares/verify-token.js'

import UserController from '../controllers/User.js'

const router = express.Router()

router.get('', UserController.users);
router.post('/register', UserController.register);
router.patch('/update', verifyToken, UserController.updateUser)


export default router;