const express = require('express');
const router = express.Router();
const { register, login, logout, getProfile, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validationMiddleware');
const { registerSchema, loginSchema, updateProfileSchema } = require('../validators/authValidator');
const upload = require('../middleware/uploadMiddleware');

router.post('/register', validateRequest(registerSchema), register);
router.post('/login', validateRequest(loginSchema), login);
router.post('/logout', protect, logout);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, upload.single('profilePicture'), validateRequest(updateProfileSchema), updateProfile);

module.exports = router;
