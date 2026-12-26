const crypto = require('crypto');
const { connect } = require('@tursodatabase/serverless');

const url = process.env.TURSO_DATABASE_URL;
if (!url) throw new Error('TURSO_DATABASE_URL is not set');

const db = connect({
  url,
  authToken: process.env.TURSO_AUTH_TOKEN
});

async function initDb() {
  await db.batch([
    `CREATE TABLE IF NOT EXISTS cars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      stock_id TEXT,
      make TEXT,
      model TEXT,
      year INTEGER,
      price_usd INTEGER,
      price_ugx INTEGER,
      mileage_km INTEGER,
      fuel TEXT,
      transmission TEXT,
      body_type TEXT,
      drive TEXT,
      engine_cc INTEGER,
      steering TEXT DEFAULT 'RHD',
      location TEXT DEFAULT 'Japan',
      duty_status TEXT DEFAULT 'CIF',
      badge TEXT DEFAULT '',
      is_sold INTEGER DEFAULT 0,
      is_featured INTEGER DEFAULT 0,
      views INTEGER DEFAULT 0,
      image_url TEXT,
      description TEXT,
      created_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS news (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      category TEXT DEFAULT 'Buying',
      excerpt TEXT,
      body TEXT,
      image_url TEXT,
      created_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      phone TEXT,
      whatsapp TEXT,
      subject TEXT,
      car_stock_id TEXT,
      message TEXT,
      preferred_contact TEXT DEFAULT 'WhatsApp',
      created_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      country TEXT DEFAULT 'Uganda',
      created_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT,
      location TEXT,
      rating INTEGER DEFAULT 5,
      comment TEXT,
      created_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password_hash TEXT
    )`
  ]);

  const adminEmail = 'zedpowerinternet@gmail.com';
  const existing = await (await db.prepare('SELECT id FROM admins WHERE email = ?')).get([adminEmail]);
  if (!existing) {
    const hash = crypto.scryptSync('admin123', 'salt', 64).toString('hex');
    await (await db.prepare('INSERT INTO admins (email, password_hash) VALUES (?, ?)')).run([adminEmail, hash]);
    console.log('[seed] admin created (admin123)');
  }

  const rCount = await (await db.prepare('SELECT COUNT(*) as c FROM reviews')).get();
  if (rCount.c === 0) {
    const reviews = [
      ['Moses K.', 'Kampala', 5, 'Smooth process from WhatsApp inquiry to delivery. My Harrier arrived clean and duty paid. Highly recommended!'],
      ['Aisha N.', 'Entebbe', 5, 'They helped me choose a fuel-efficient Noah for my family. Transparent pricing in both USD and UGX.'],
      ['Patrick O.', 'Gulu', 4, 'Bought a Toyota Hilux for my construction business. Well-maintained truck and honest team.']
    ];
    const ins = await db.prepare('INSERT INTO reviews (customer_name, location, rating, comment, created_at) VALUES (?, ?, ?, ?, ?)');
    for (const r of reviews) await ins.run([...r, new Date().toISOString()]);
    console.log('[seed] reviews inserted:', reviews.length);
  }

  const cCount = await (await db.prepare('SELECT COUNT(*) as c FROM cars')).get();
  if (cCount.c === 0) {
    const cars = [
      ['SBT-101', 'Toyota', 'Land Cruiser Prado TX', 2018, 23500, 88000000, 68000, 'Diesel', 'Automatic', 'SUV', '4WD', 2800, 'Japan', 'Duty Paid', 'Red Tag Sale', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800', 'Clean 2018 Prado TX, leather seats, sunroof, ready for Kampala roads.'],
      ['SBT-102', 'Toyota', 'Harrier', 2019, 17800, 66750000, 52000, 'Petrol', 'Automatic', 'SUV', '2WD', 2000, 'Japan', 'CIF', 'New Arrival', 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=800', 'Elegant Toyota Harrier with low mileage and full service history.'],
      ['SBT-103', 'Toyota', 'Noah', 2017, 12400, 46500000, 84000, 'Petrol', 'Automatic', 'Mini Van', '2WD', 2000, 'Japan', 'CIF', 'Fast Delivery', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800', '8-seater family Noah, dual sliding doors, very economical.']
    ];
    const ins = await db.prepare(`
      INSERT INTO cars (stock_id, make, model, year, price_usd, price_ugx, mileage_km, fuel, transmission, body_type, drive, engine_cc, location, duty_status, badge, image_url, description, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of cars) await ins.run([...c, new Date().toISOString()]);
    console.log('[seed] cars inserted:', cars.length);
  }

  const nCount = await (await db.prepare('SELECT COUNT(*) as c FROM news')).get();
  if (nCount.c === 0) {
    const news = [
      ['URA Customs Duty Guide for Imported Cars in Uganda', 'Import Policy', 'Understand how URA calculates import duty, VAT, and environmental levy on used cars.', 'When importing a used vehicle into Uganda, URA assesses duty based on CIF value, engine size, and age of the vehicle. Buyers should always confirm if a bond price is Duty Paid or CIF.', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800']
    ];
    const ins = await db.prepare('INSERT INTO news (title, category, excerpt, body, image_url, created_at) VALUES (?, ?, ?, ?, ?, ?)');
    for (const n of news) await ins.run([...n, new Date().toISOString()]);
    console.log('[seed] news inserted:', news.length);
  }
}

module.exports = { db, initDb };
