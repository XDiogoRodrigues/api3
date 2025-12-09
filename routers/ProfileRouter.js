import express from 'express'

// middleware
import verifyToken from '../middlewares/verify-token.js'

const router = express.Router();

// controller
import ProfileController from '../controllers/Profile.js'

router.patch('/update', verifyToken, ProfileController.updateProfile);
router.get('', ProfileController.profiles);


export default router;