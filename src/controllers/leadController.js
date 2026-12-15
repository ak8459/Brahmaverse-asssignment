const mongoose = require('mongoose');
const Lead = require('../models/Lead');

async function submitEnquiry(req, res, next) {
  try {
    const { name, email, phone, courseInterest, message } = req.body;

    const lead = await Lead.create({
      name,
      email,
      phone,
      courseInterest,
      message,
    });

    res.status(201).json({ lead });
  } catch (err) {
    next(err);
  }
}

async function getUnclaimedLeads(_req, res, next) {
  try {
    const leads = await Lead.find({ isClaimed: false }).sort({ createdAt: -1 });
    res.json({ leads });
  } catch (err) {
    next(err);
  }
}

async function getClaimedLeads(req, res, next) {
  try {
    const leads = await Lead.find({
      isClaimed: true,
      claimedBy: req.employee._id,
    }).sort({ claimedAt: -1 });

    res.json({ leads });
  } catch (err) {
    next(err);
  }
}

async function claimLead(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid lead ID' });
    }

    // Atomic update prevents two counselors from claiming the same lead simultaneously
    const lead = await Lead.findOneAndUpdate(
      { _id: id, isClaimed: false },
      {
        $set: {
          isClaimed: true,
          claimedBy: req.employee._id,
          claimedAt: new Date(),
        },
      },
      { new: true }
    );

    if (!lead) {
      const exists = await Lead.exists({ _id: id });
      if (!exists) {
        return res.status(404).json({ message: 'Lead not found' });
      }
      return res.status(409).json({ message: 'Lead has already been claimed' });
    }

    res.json({ lead });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  submitEnquiry,
  getUnclaimedLeads,
  getClaimedLeads,
  claimLead,
};
