const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');

// Rate limiting for form submissions
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: { success: false, message: 'Too many requests. Please try again later.' }
});

// In-memory storage (replace with DB in production)
const inquiries = [];
const quotes = [];

// ─── Contact Form ──────────────────────────────────────
router.post('/contact',
  formLimiter,
  [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('phone').trim().notEmpty().withMessage('Phone is required').isMobilePhone(),
    body('subject').trim().notEmpty().withMessage('Subject is required'),
    body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 10, max: 1000 }),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const inquiry = {
      id: Date.now(),
      ...req.body,
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    inquiries.push(inquiry);

    console.log('New inquiry received:', inquiry);

    res.json({
      success: true,
      message: 'Thank you! We will contact you within 24 hours.',
      id: inquiry.id
    });
  }
);

// ─── Quote Request ──────────────────────────────────────
router.post('/quote',
  formLimiter,
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('company').trim().notEmpty().withMessage('Company name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('productType').trim().notEmpty().withMessage('Product type is required'),
    body('capacity').trim().notEmpty().withMessage('Capacity is required'),
    body('span').trim().notEmpty().withMessage('Span is required'),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const quote = {
      id: `QR-${Date.now()}`,
      ...req.body,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    quotes.push(quote);

    console.log('New quote request:', quote);

    res.json({
      success: true,
      message: 'Quote request submitted! Our team will provide a detailed quote within 2 business days.',
      quoteId: quote.id
    });
  }
);

// ─── Admin: Get all inquiries (protect in production with auth) ──────
router.get('/inquiries', (req, res) => {
  res.json({ success: true, data: inquiries, count: inquiries.length });
});

router.get('/quotes', (req, res) => {
  res.json({ success: true, data: quotes, count: quotes.length });
});

// ─── Health Check ──────────────────────────────────────
router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
