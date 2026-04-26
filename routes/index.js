const express = require('express');
const router = express.Router();
const { products, stats, certifications, testimonials } = require('../data/products');

// Home Page
router.get('/', (req, res) => {
  res.render('home', {
    title: 'Malgudi Cranes & Components | Leading Crane Manufacturer in Pune',
    metaDesc: 'Leading manufacturer of EOT Cranes, Jib Cranes, Gantry Cranes & Wire Rope Hoists in Pune. ISO certified. 20+ years of excellence. Get a free quote today.',
    products: products.slice(0, 4),
    stats,
    testimonials,
    certifications,
    isHome: true
  });
});

// Products Page
router.get('/products', (req, res) => {
  const category = req.query.category;
  const filteredProducts = category
    ? products.filter(p => p.category.toLowerCase().includes(category.toLowerCase()))
    : products;

  res.render('products', {
    title: 'Our Products | Malgudi Cranes & Components',
    metaDesc: 'Explore our complete range of cranes - EOT, Jib, Gantry, Monorail cranes and Wire Rope Hoists manufactured to IS standards.',
    products: filteredProducts,
    allProducts: products,
    activeCategory: category || 'all',
    isProducts: true
  });
});

// Single Product Page
router.get('/products/:slug', (req, res) => {
  const product = products.find(p => p.slug === req.params.slug);
  if (!product) return res.status(404).render('404', { title: 'Product Not Found' });

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  res.render('product-detail', {
    title: `${product.name} | Malgudi Cranes`,
    metaDesc: product.description,
    product,
    relatedProducts
  });
});

// About Page
router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us | Malgudi Cranes & Components',
    metaDesc: 'Learn about Malgudi Cranes & Components - established 2003 in Bhosari MIDC, Pune. Led by MD Mr. Mallesh B.K. with a vision for quality material handling solutions.',
    stats,
    certifications,
    isAbout: true
  });
});

// Contact Page
router.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us | Malgudi Cranes & Components',
    metaDesc: 'Contact Malgudi Cranes in Bhosari MIDC, Pune. Get a free quote for cranes and material handling equipment.',
    isContact: true
  });
});

// Quote Page
router.get('/get-quote', (req, res) => {
  res.render('quote', {
    title: 'Get a Free Quote | Malgudi Cranes & Components',
    metaDesc: 'Request a free quote for EOT Cranes, Jib Cranes, Gantry Cranes and more. We provide customized solutions.',
    products,
    isQuote: true
  });
});

module.exports = router;
