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

  const cCount = await (await db.prepare('SELECT COUNT(*) as c FROM cars')).get();
  if (cCount.c === 0) {
    // Approx 1 USD = 3,750 UGX
    const rate = 3750;
    const cars = [
      ['SBT-101', 'Toyota', 'Land Cruiser Prado TX', 2018, 23500, 18500, 68000, 'Diesel', 'Automatic', 'SUV', '4WD', 2800, 'Japan', 'Duty Paid', 'Red Tag Sale', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800', 'Clean 2018 Prado TX, leather seats, sunroof, ready for Kampala roads.'],
      ['SBT-102', 'Toyota', 'Harrier', 2019, 17800, 49000, 52000, 'Petrol', 'Automatic', 'SUV', '2WD', 2000, 'Japan', 'CIF', 'New Arrival', 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=800', 'Elegant Toyota Harrier with low mileage and full service history.'],
      ['SBT-103', 'Toyota', 'Noah', 2017, 12400, 95000, 84000, 'Petrol', 'Automatic', 'Mini Van', '2WD', 2000, 'Japan', 'CIF', 'Fast Delivery', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800', '8-seater family Noah, dual sliding doors, very economical.'],
      ['SBT-104', 'Toyota', 'Hilux Double Cab', 2018, 21500, 110000, 91000, 'Diesel', 'Manual', 'Pick up', '4WD', 2400, 'Japan', 'Duty Paid', 'Top Seller', 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800', 'Strong Hilux 4WD pickup, ideal for upcountry and construction use.'],
      ['SBT-105', 'Subaru', 'Forester XT', 2017, 10800, 42000, 76000, 'Petrol', 'Automatic', 'SUV', '4WD', 2000, 'Japan', 'CIF', 'SBT Stock', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800', 'Turbo Forester XT in great condition, powerful and stable.'],
      ['SBT-106', 'Mazda', 'CX-5', 2018, 13200, 46000, 59000, 'Diesel', 'Automatic', 'SUV', '2WD', 2200, 'Japan', 'CIF', 'New Arrival', 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800', 'Stylish Mazda CX-5 with skyactiv diesel engine and low fuel consumption.'],
      ['SBT-107', 'Honda', 'Civic', 2016, 7200, 89000, 112000, 'Petrol', 'Automatic', 'Sedan', '2WD', 1500, 'Japan', 'CIF', '', 'https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?w=800', 'Well-maintained Honda Civic, smooth ride and affordable spare parts.'],
      ['SBT-108', 'Honda', 'CR-V', 2017, 11500, 65000, 88000, 'Petrol', 'Automatic', 'SUV', '4WD', 2000, 'Japan', 'CIF', 'Fast Delivery', 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800', 'Spacious Honda CR-V with reverse camera and clean interior.'],
      ['SBT-109', 'Nissan', 'X-Trail', 2017, 10200, 54000, 79000, 'Petrol', 'Automatic', 'SUV', '4WD', 2000, 'Japan', 'CIF', '', 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800', '7-seater X-Trail, reliable family SUV with 4WD capability.'],
      ['SBT-110', 'Nissan', 'Note e-Power', 2018, 6800, 28000, 64000, 'Hybrid', 'Automatic', 'Hatchback', '2WD', 1200, 'Japan', 'CIF', 'Red Tag Sale', 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800', 'Fuel-saving Note e-Power hybrid, city-friendly and quiet.'],
      ['SBT-111', 'Suzuki', 'Swift', 2018, 5400, 21000, 48000, 'Petrol', 'Automatic', 'Hatchback', '2WD', 1200, 'Japan', 'CIF', 'New Arrival', 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800', 'Compact Suzuki Swift, easy to park, low fuel consumption.'],
      ['SBT-112', 'Suzuki', 'Every Van', 2017, 4100, 18000, 69000, 'Petrol', 'Manual', 'Van', '2WD', 660, 'Japan', 'CIF', '', 'https://images.unsplash.com/photo-1543465077-db45d34b88a5?w=800', 'Kei delivery van, perfect for small business and cargo.'],
      ['SBT-113', 'Mitsubishi', 'Pajero', 2016, 15800, 82000, 95000, 'Diesel', 'Automatic', 'SUV', '4WD', 2400, 'Japan', 'Duty Paid', 'Top Seller', 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800', 'Heavy duty Pajero 4WD, strong engine for upcountry roads.'],
      ['SBT-114', 'Mitsubishi', 'Outlander', 2017, 9900, 48000, 72000, 'Petrol', 'Automatic', 'SUV', '4WD', 2000, 'Japan', 'CIF', '', 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800', 'Comfortable Outlander SUV with 7 seats and clean body.'],
      ['SBT-115', 'Daihatsu', 'Terios', 2016, 6400, 31000, 105000, 'Petrol', 'Manual', 'SUV', '4WD', 1500, 'Japan', 'CIF', '', 'https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=800', 'Economical Terios 4WD, easy maintenance in Uganda.'],
      ['SBT-116', 'Volkswagen', 'Golf', 2016, 7800, 39000, 83000, 'Petrol', 'Automatic', 'Hatchback', '2WD', 1400, 'UK', 'CIF', '', 'https://images.unsplash.com/photo-1471479917193-f00955256257?w=800', 'Solid German hatchback, smooth highway driving.'],
      ['SBT-117', 'BMW', 'X5', 2015, 16900, 44000, 97000, 'Diesel', 'Automatic', 'SUV', '4WD', 3000, 'UK', 'CIF', 'Featured', 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800', 'Luxury BMW X5 with full leather interior and panoramic roof.'],
      ['SBT-118', 'Mercedes', 'C-Class', 2016, 14500, 41000, 61000, 'Petrol', 'Automatic', 'Sedan', '2WD', 2000, 'UK', 'CIF', '', 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800', 'Executive C-Class sedan, clean and well serviced.'],
      ['SBT-119', 'Lexus', 'RX 350', 2016, 18900, 57000, 74000, 'Petrol', 'Automatic', 'SUV', '4WD', 3500, 'Japan', 'Duty Paid', 'Red Tag Sale', 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800', 'Premium Lexus RX 350, quiet cabin and powerful V6 engine.'],
      ['SBT-120', 'Hyundai', 'Tucson', 2018, 11200, 55000, 66000, 'Diesel', 'Automatic', 'SUV', '2WD', 2000, 'Korea', 'CIF', 'New Arrival', 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800', 'Modern Hyundai Tucson, stylish and fuel-efficient diesel.'],
      ['SBT-121', 'Kia', 'Sportage', 2017, 10400, 52000, 71000, 'Petrol', 'Automatic', 'SUV', '2WD', 2000, 'Korea', 'CIF', '', 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800', 'Family Kia Sportage with reverse camera and alloy wheels.'],
      ['SBT-122', 'Isuzu', 'D-Max Pickup', 2017, 13900, 76000, 92000, 'Diesel', 'Manual', 'Pick up', '4WD', 2500, 'Thailand', 'Duty Paid', 'Fast Delivery', 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800', 'Tough Isuzu D-Max pickup for heavy farm and business work.'],
      ['SBT-123', 'Hino', 'Dutro Truck', 2016, 14800, 88000, 115000, 'Diesel', 'Manual', 'Truck', '2WD', 4000, 'Japan', 'CIF', '', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800', 'Reliable Hino light truck, suitable for distribution businesses.'],
      ['SBT-124', 'Toyota', 'Coaster Bus', 2015, 26500, 120000, 145000, 'Diesel', 'Manual', 'Bus', '2WD', 4200, 'Japan', 'CIF', '', 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800', '26-seater Coaster bus for schools, churches, and tour operators.']
    ];

    const ins = await db.prepare(`
      INSERT INTO cars (stock_id, make, model, year, price_usd, price_ugx, mileage_km, fuel, transmission, body_type, drive, engine_cc, location, duty_status, badge, image_url, description, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of cars) {
      await ins.run([...c, new Date().toISOString()]);
    }
    console.log('[seed] cars inserted:', cars.length);
  }

  const nCount = await (await db.prepare('SELECT COUNT(*) as c FROM news')).get();
  if (nCount.c === 0) {
    const news = [
      ['URA Customs Duty Guide for Imported Cars in Uganda', 'Import Policy', 'Understand how URA calculates import duty, VAT, and environmental levy on used cars.', 'When importing a used vehicle into Uganda, URA assesses duty based on CIF value, engine size, and age of the vehicle. Buyers should always confirm if a bond price is Duty Paid or CIF.', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800'],
      ['Why SUVs & Pickups Dominate Ugandan Roads', 'Car Information', 'High ground clearance and 4WD capability make SUVs and pickups the top choice.', 'From Toyota Prado to Hilux and Isuzu D-Max, Ugandan drivers prefer 4WD vehicles that handle murram roads and upcountry travel comfortably.', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800'],
      ['Tips for Buying a Used Japanese Car from Kampala Bonds', 'Buying', 'Check mileage, service history, duty status, and inspect the engine before paying.', 'Always verify the Stock ID, inspect the logbook and duty documents, and take a mechanic along for a physical test drive at the bond before committing.', 'https://images.unsplash.com/photo-1568844293987-59022ff58d32?w=800'],
      ['Fuel-Saving Hybrid Cars in Uganda: Are They Worth It?', 'Car Care', 'Hybrids like Toyota Noah and Nissan Note cut fuel costs in city traffic.', 'With rising fuel prices, hybrid imports are gaining popularity in Kampala. Battery health checks and hybrid specialist mechanics are key before buying.', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800']
    ];
    const ins = await db.prepare('INSERT INTO news (title, category, excerpt, body, image_url, created_at) VALUES (?, ?, ?, ?, ?, ?)');
    for (const n of news) await ins.run([...n, new Date().toISOString()]);
    console.log('[seed] news inserted:', news.length);
  }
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

module.exports = { db, initDb };
