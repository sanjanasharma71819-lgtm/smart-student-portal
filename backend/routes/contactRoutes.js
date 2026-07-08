const express = require('express');
const router = express.Router();
const { submitContact } = require('../controllers/contactController');
const validateRequest = require('../middleware/validationMiddleware');
const { contactSchema } = require('../validators/contactValidator');

router.post('/', validateRequest(contactSchema), submitContact);

module.exports = router;
