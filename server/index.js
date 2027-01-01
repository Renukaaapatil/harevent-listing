import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Load sample vendor dataset from JSON file
const DATA_PATH = path.join(__dirname, 'data', 'vendors.json');

function loadVendors() {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

function buildFilterMeta(vendors) {
  const events = Array.from(
    new Set(vendors.flatMap((vendor) => vendor.events))
  ).sort();
  const categories = Array.from(
    new Set(vendors.map((vendor) => vendor.category))
  ).sort();
  const cities = Array.from(
    new Set(vendors.map((vendor) => vendor.city))
  ).sort();

  return { events, categories, cities };
}

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'HarEvent API', timestamp: new Date().toISOString() });
});

// Metadata endpoint for dropdown filters and summary counts
app.get('/api/meta', (_req, res) => {
  try {
    const vendors = loadVendors();
    const avgRating =
      vendors.length > 0
        ? Number(
            (
              vendors.reduce((sum, v) => sum + Number(v.rating || 0), 0) /
              vendors.length
            ).toFixed(1)
          )
        : 0;

    res.json({
      totalVendors: vendors.length,
      topVendorCount: vendors.filter((v) => v.isTopVendor).length,
      avgRating,
      filters: buildFilterMeta(vendors),
    });
  } catch (error) {
    console.error('Error loading metadata:', error);
    res.status(500).json({ error: 'Failed to load vendor metadata.' });
  }
});

// Main vendor listing endpoint with search, filters, featured flag, and sorting
app.get('/api/vendors', (req, res) => {
  try {
    const allVendors = loadVendors();
    const {
      search = '',
      event = '',
      category = '',
      city = '',
      featured = '',
      sort = 'recommended',
    } = req.query;

    const normalizedSearch = String(search).trim().toLowerCase();
    const normalizedEvent = String(event).trim().toLowerCase();
    const normalizedCategory = String(category).trim().toLowerCase();
    const normalizedCity = String(city).trim().toLowerCase();

    let filtered = allVendors.filter((vendor) => {
      if (normalizedSearch) {
        const haystack = [
          vendor.name,
          vendor.category,
          vendor.city,
          vendor.neighborhood,
          vendor.shortTag,
          ...(vendor.events || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedSearch)) return false;
      }

      if (normalizedEvent && normalizedEvent !== 'all') {
        const matchesEvent = (vendor.events || []).some(
          (ev) => ev.toLowerCase() === normalizedEvent
        );
        if (!matchesEvent) return false;
      }

      if (normalizedCategory && normalizedCategory !== 'all') {
        if (vendor.category.toLowerCase() !== normalizedCategory) return false;
      }

      if (normalizedCity && normalizedCity !== 'all') {
        if (vendor.city.toLowerCase() !== normalizedCity) return false;
      }

      if (featured === 'true' && !vendor.isTopVendor) {
        return false;
      }

      return true;
    });

    // Apply sorting
    switch (String(sort)) {
      case 'rating':
        filtered = [...filtered].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'price_asc':
        filtered = [...filtered].sort((a, b) => a.startingPrice - b.startingPrice);
        break;
      case 'price_desc':
        filtered = [...filtered].sort((a, b) => b.startingPrice - a.startingPrice);
        break;
      case 'name':
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'recommended':
      default:
        filtered = [...filtered].sort(
          (a, b) => Number(b.isTopVendor) - Number(a.isTopVendor) || b.rating - a.rating
        );
        break;
    }

    res.json({
      totalAll: allVendors.length,
      count: filtered.length,
      vendors: filtered,
      filters: buildFilterMeta(allVendors),
    });
  } catch (error) {
    console.error('Error fetching vendors:', error);
    res.status(500).json({ error: 'Failed to load vendor listings.' });
  }
});

// Single vendor detail endpoint
app.get('/api/vendors/:id', (req, res) => {
  try {
    const vendors = loadVendors();
    const vendor = vendors.find((v) => v.id === req.params.id);
    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found.' });
    }
    res.json(vendor);
  } catch (error) {
    console.error('Error fetching vendor detail:', error);
    res.status(500).json({ error: 'Failed to load vendor details.' });
  }
});

// Mock demo login endpoint (no full authentication required)
app.post('/api/login', (req, res) => {
  const { role, email, password, businessName } = req.body || {};

  if (!role || !['customer', 'vendor'].includes(role)) {
    return res.status(400).json({ error: 'Please select Customer or Vendor role.' });
  }

  const cleanEmail = String(email || '').trim();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (!password || String(password).length < 4) {
    return res.status(400).json({ error: 'Password must be at least 4 characters.' });
  }

  const displayName =
    role === 'vendor' && String(businessName || '').trim()
      ? String(businessName).trim()
      : cleanEmail.split('@')[0].replace(/[._-]/g, ' ');

  res.json({
    success: true,
    message: `Signed in as ${role === 'vendor' ? 'Vendor' : 'Customer'} (Demo Mode).`,
    user: {
      role,
      email: cleanEmail,
      name: displayName.replace(/\b\w/g, (char) => char.toUpperCase()),
      token: `demo-${role}-${Date.now()}`,
    },
  });
});

// Serve static React build in production
const DIST_PATH = path.join(__dirname, '..', 'dist');
if (fs.existsSync(DIST_PATH)) {
  app.use(express.static(DIST_PATH));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_PATH, 'index.html'));
  });
} else {
  // Also serve public/images during standalone server mode
  const PUBLIC_PATH = path.join(__dirname, '..', 'public');
  if (fs.existsSync(PUBLIC_PATH)) {
    app.use(express.static(PUBLIC_PATH));
  }
}

app.listen(PORT, () => {
  console.log(`HarEvent API server running at http://localhost:${PORT}`);
});
