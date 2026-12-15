const express = require('express');
const auth = require('../middleware/auth');
const {
  submitEnquiry,
  getUnclaimedLeads,
  getClaimedLeads,
  claimLead,
} = require('../controllers/leadController');

const router = express.Router();

router.post('/', submitEnquiry);
router.get('/unclaimed', auth, getUnclaimedLeads);
router.get('/claimed', auth, getClaimedLeads);
router.patch('/:id/claim', auth, claimLead);

module.exports = router;
