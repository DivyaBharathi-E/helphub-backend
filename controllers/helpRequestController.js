// backend/controllers/helpRequestController.js
const HelpRequest = require('../models/HelpRequest');

// Submit new request
const submitHelpRequest = async (req, res) => {
  try {
    const { name, phone, location, description } = req.body;
    const newRequest = new HelpRequest({ name, phone, location, description });
    await newRequest.save();
    res.status(201).json({ message: 'Help request submitted successfully' });
  } catch (error) {
    console.error('Error saving request:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get all help requests
const getAllHelpRequests = async (req, res) => {
  try {
    const requests = await HelpRequest.find().sort({ createdAt: -1 });
    res.status(200).json(requests);
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  submitHelpRequest,
  getAllHelpRequests
};
