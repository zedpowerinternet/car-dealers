const express = require('express');
const path = require('path');
const crypto = require('crypto');
const { db, initDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const WHATSAPP_NUMBER = '256769634226';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function hashPassword(pw) {
  return crypto.scryptSync(pw, 'salt', 64).toString('hex');
}

async function requireAdmin(req, res, next) {
  const email = req.headers['x-admin-email'];
  const pw = req.headers['x-admin-password'];
  if (!email || !pw) return res.status(401).json({ error: 'Admin credentials required' });
  try {
    const admin = await (await db.prepare('SELECT * FROM admins WHERE email = ?')).get([email]);
    if (!admin || admin.password_hash !== hashPassword(pw)) {
      return res.status(403).json({ error: 'Invalid admin credentials' });
    }
    next();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

app.get('/api/health', async (req, res) => {
  try {
    const c = await (await db.prepare('SELECT COUNT(*) as c FROM cars')).get();
    const n = await (await db.prepare('SELECT COUNT(*) as c FROM news')).get();
    const i = await (await db.prepare('SELECT COUNT(*) as c FROM inquiries')).get();
    res.json({ status: 'ok', cars: c.c, news: n.c, inquiries: i.c });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/cars', async (req, res) => {
  try {
    const { make, model, body_type, fuel, transmission, drive, duty_status, min_price, max_price, min_year, max_year, max_mileage, search, badge } = req.query;
    let rows = await (await db.prepare('SELECT * FROM cars WHERE is_sold = 0 ORDER BY is_featured DESC, id DESC')).all();

    if (make) rows = rows.filter(r => r.make.toLowerCase() === make.toLowerCase());
    if (model) rows = rows.filter(r => r.model.toLowerCase().includes(model.toLowerCase()));
    if (body_type) rows = rows.filter(r => r.body_type.toLowerCase() === body_type.toLowerCase());
    if (fuel) rows = rows.filter(r => r.fuel.toLowerCase() === fuel.toLowerCase());
    if (transmission) rows = rows.filter(r => r.transmission.toLowerCase() === transmission.toLowerCase());
    if (drive) rows = rows.filter(r => r.drive.toLowerCase() === drive.toLowerCase());
    if (duty_status) rows = rows.filter(r => r.duty_status.toLowerCase() === duty_status.toLowerCase());
    if (badge) rows = rows.filter(r => (r.badge || '').toLowerCase().includes(badge.toLowerCase()));
    if (min_price) rows = rows.filter(r => r.price_usd >= Number(min_price));
    if (max_price) rows = rows.filter(r => r.price_usd <= Number(max_price));
    if (min_year) rows = rows.filter(r => r.year >= Number(min_year));
    if (max_year) rows = rows.filter(r => r.year <= Number(max_year));
    if (max_mileage) rows = rows.filter(r => r.mileage_km <= Number(max_mileage));
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(r =>
        r.stock_id.toLowerCase().includes(q) ||
        r.make.toLowerCase().includes(q) ||
        r.model.toLowerCase().includes(q)
      );
    }

    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/cars/:id', async (req, res) => {
  try {
    const car = await (await db.prepare('SELECT * FROM cars WHERE id = ? OR stock_id = ?')).get([req.params.id, req.params.id]);
    if (!car) return res.status(404).json({ error: 'Car not found' });
    await (await db.prepare('UPDATE cars SET views = COALESCE(views,0) + 1 WHERE id = ?')).run([car.id]);
    const related = await (await db.prepare('SELECT id, stock_id, make, model, year, price_usd, price_ugx, image_url FROM cars WHERE make = ? AND id != ? AND is_sold = 0 LIMIT 4')).all([car.make, car.id]);
    res.json({ ...car, views: (car.views || 0) + 1, related });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/news', async (req, res) => {
  try {
    const rows = await (await db.prepare('SELECT * FROM news ORDER BY id DESC')).all();
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/inquiries', async (req, res) => {
  const { name, phone, whatsapp, subject, car_stock_id, message, preferred_contact } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone required' });
  try {
    const ins = await db.prepare(`
      INSERT INTO inquiries (name, phone, whatsapp, subject, car_stock_id, message, preferred_contact, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const info = await ins.run([name, phone, whatsapp || '', subject || 'General Inquiry', car_stock_id || '', message || '', preferred_contact || 'WhatsApp', new Date().toISOString()]);
    const waText = `Hello Car Deals Uganda, I am ${encodeURIComponent(name)}. Subject: ${encodeURIComponent(subject || 'Car Inquiry')}${car_stock_id ? ' (Stock: ' + encodeURIComponent(car_stock_id) + ')' : ''}. ${encodeURIComponent(message || '')}`;
    res.json({
      ok: true,
      inquiry_id: info.lastInsertRowid || info.lastRowid,
      whatsapp_url: `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


app.get('/api/reviews', async (req, res) => {
  try {
    const rows = await (await db.prepare('SELECT * FROM reviews ORDER BY id DESC')).all();
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/subscribe', async (req, res) => {
  const { email, country } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  try {
    const ins = await db.prepare('INSERT OR IGNORE INTO subscribers (email, country, created_at) VALUES (?, ?, ?)');
    await ins.run([email, country || 'Uganda', new Date().toISOString()]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/subscribers', requireAdmin, async (req, res) => {
  try {
    const rows = await (await db.prepare('SELECT * FROM subscribers ORDER BY id DESC')).all();
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// --- Admin ---
app.get('/api/admin/inquiries', requireAdmin, async (req, res) => {
  try {
    const rows = await (await db.prepare('SELECT * FROM inquiries ORDER BY id DESC')).all();
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/admin/cars', requireAdmin, async (req, res) => {
  const { stock_id, make, model, year, price_usd, price_ugx, mileage_km, fuel, transmission, body_type, drive, engine_cc, location, duty_status, badge, is_featured, image_url, description } = req.body;
  try {
    const ins = await db.prepare(`
      INSERT INTO cars (stock_id, make, model, year, price_usd, price_ugx, mileage_km, fuel, transmission, body_type, drive, engine_cc, location, duty_status, badge, is_featured, image_url, description, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const info = await ins.run([
      stock_id || ('SBT-' + Date.now().toString().slice(-4)),
      make, model, Number(year), Number(price_usd), Number(price_ugx),
      Number(mileage_km || 0), fuel || 'Petrol', transmission || 'Automatic',
      body_type || 'SUV', drive || '2WD', Number(engine_cc || 2000),
      location || 'Japan', duty_status || 'CIF', badge || '',
      is_featured ? 1 : 0, image_url || '', description || '', new Date().toISOString()
    ]);
    res.json({ ok: true, id: info.lastInsertRowid || info.lastRowid });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/admin/cars/:id', requireAdmin, async (req, res) => {
  const { stock_id, make, model, year, price_usd, price_ugx, mileage_km, fuel, transmission, body_type, drive, engine_cc, location, duty_status, badge, is_sold, is_featured, image_url, description } = req.body;
  try {
    await (await db.prepare(`
      UPDATE cars SET stock_id=?, make=?, model=?, year=?, price_usd=?, price_ugx=?, mileage_km=?, fuel=?, transmission=?, body_type=?, drive=?, engine_cc=?, location=?, duty_status=?, badge=?, is_sold=?, is_featured=?, image_url=?, description=? WHERE id=?
    `)).run([
      stock_id, make, model, Number(year), Number(price_usd), Number(price_ugx),
      Number(mileage_km || 0), fuel, transmission, body_type, drive, Number(engine_cc || 2000),
      location, duty_status, badge || '', is_sold ? 1 : 0, is_featured ? 1 : 0,
      image_url || '', description || '', req.params.id
    ]);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/admin/cars/:id', requireAdmin, async (req, res) => {
  try {
    await (await db.prepare('DELETE FROM cars WHERE id = ?')).run([req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/admin/news', requireAdmin, async (req, res) => {
  const { title, category, excerpt, body, image_url } = req.body;
  try {
    const ins = await db.prepare('INSERT INTO news (title, category, excerpt, body, image_url, created_at) VALUES (?, ?, ?, ?, ?, ?)');
    const info = await ins.run([title, category || 'Buying', excerpt || '', body || '', image_url || '', new Date().toISOString()]);
    res.json({ ok: true, id: info.lastInsertRowid || info.lastRowid });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/admin/news/:id', requireAdmin, async (req, res) => {
  try {
    await (await db.prepare('DELETE FROM news WHERE id = ?')).run([req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

initDb().then(() => {
  app.listen(PORT, () => console.log(`Car Dealers server running at http://localhost:${PORT}`));
}).catch(err => {
  console.error('DB init failed:', err);
  process.exit(1);
});
