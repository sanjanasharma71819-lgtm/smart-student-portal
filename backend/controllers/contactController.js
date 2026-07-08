const Contact = require('../models/Contact');

// @desc    Submit a new contact message
// @route   POST /api/contact
// @access  Public
const submitContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Your inquiry has been submitted successfully! We will contact you soon.',
      contact,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitContact,
};
