(function () {
  const WA = '256769634226';
  const header = document.querySelector('header');

  if (header) {
    const menuBtn = document.createElement('button');
    menuBtn.innerHTML = '☰';
    menuBtn.setAttribute('aria-label', 'Open Menu');
    menuBtn.style.cssText = 'background:none;border:none;font-size:1.4rem;cursor:pointer;color:#1e293b;margin-right:8px;line-height:1;';
    menuBtn.onclick = () => window.toggleDrawer(true);
    header.prepend(menuBtn);
  }

  const overlay = document.createElement('div');
  overlay.id = 'navOverlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:40;display:none;';
  overlay.onclick = () => window.toggleDrawer(false);
  document.body.appendChild(overlay);

  const drawer = document.createElement('aside');
  drawer.id = 'navDrawer';
  drawer.style.cssText = 'position:fixed;top:0;left:0;bottom:0;width:78%;max-width:300px;background:#fff;z-index:50;transform:translateX(-100%);transition:transform .25s;overflow-y:auto;box-shadow:2px 0 12px rgba(0,0,0,0.2);';
  drawer.innerHTML = `
    <div style="background:#e60012;color:#fff;padding:16px;display:flex;justify-content:space-between;align-items:center;font-weight:800;">
      <span>UgandaCarDeals</span>
      <button onclick="toggleDrawer(false)" style="background:none;border:none;color:#fff;font-size:1.2rem;cursor:pointer;">✕</button>
    </div>
    <div style="padding:8px 0;">
      <a href="/" style="display:block;padding:12px 16px;text-decoration:none;color:#111;border-bottom:1px solid #f0f0f0;font-weight:600;">🏠 Home</a>
      <a href="/cars.html" style="display:block;padding:12px 16px;text-decoration:none;color:#111;border-bottom:1px solid #f0f0f0;font-weight:600;">🚗 Find Cars</a>
      <a href="/how-to-buy.html" style="display:block;padding:12px 16px;text-decoration:none;color:#111;border-bottom:1px solid #f0f0f0;font-weight:600;">📋 How to Buy</a>
      <a href="/about.html" style="display:block;padding:12px 16px;text-decoration:none;color:#111;border-bottom:1px solid #f0f0f0;font-weight:600;">🏢 About Us</a>
      <a href="/faq.html" style="display:block;padding:12px 16px;text-decoration:none;color:#111;border-bottom:1px solid #f0f0f0;font-weight:600;">❓ FAQ</a>
      <a href="/contact.html" style="display:block;padding:12px 16px;text-decoration:none;color:#111;border-bottom:1px solid #f0f0f0;font-weight:600;">📞 Contact Us</a>
      <a href="/admin.html" style="display:block;padding:12px 16px;text-decoration:none;color:#111;border-bottom:1px solid #f0f0f0;font-weight:600;">⚙️ Admin Panel</a>
    </div>
    <div style="padding:14px 16px;font-size:0.78rem;color:#6b7280;">
      📍 Kampala, Uganda<br>
      📞 WhatsApp: <a href="https://wa.me/${WA}" style="color:#e60012;font-weight:700;">+256769634226</a>
    </div>
  `;
  document.body.appendChild(drawer);

  window.toggleDrawer = function (open) {
    drawer.style.transform = open ? 'translateX(0)' : 'translateX(-100%)';
    overlay.style.display = open ? 'block' : 'none';
  };

  const footer = document.createElement('footer');
  footer.style.cssText = 'background:#1e293b;color:#cbd5e1;padding:24px 16px 80px;font-size:0.8rem;margin-top:24px;';
  footer.innerHTML = `
    <div style="max-width:720px;margin:0 auto;">
      <div style="font-weight:900;color:#fff;font-size:1.1rem;margin-bottom:6px;">Uganda<span style="color:#e60012;">CarDeals</span></div>
      <p style="margin-bottom:14px;color:#94a3b8;">Quality used cars delivered to Uganda · Duty Paid & CIF stock.</p>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
        <div>
          <strong style="color:#fff;display:block;margin-bottom:6px;">Company</strong>
          <a href="/about.html" style="color:#cbd5e1;text-decoration:none;display:block;margin-bottom:4px;">About Us</a>
          <a href="/faq.html" style="color:#cbd5e1;text-decoration:none;display:block;margin-bottom:4px;">FAQ</a>
          <a href="/contact.html" style="color:#cbd5e1;text-decoration:none;display:block;margin-bottom:4px;">Contact Us</a>
          <a href="/how-to-buy.html" style="color:#cbd5e1;text-decoration:none;display:block;margin-bottom:4px;">How to Buy</a>
        </div>
        <div>
          <strong style="color:#fff;display:block;margin-bottom:6px;">Browse Stock</strong>
          <a href="/cars.html?body_type=SUV" style="color:#cbd5e1;text-decoration:none;display:block;margin-bottom:4px;">SUVs</a>
          <a href="/cars.html?body_type=Sedan" style="color:#cbd5e1;text-decoration:none;display:block;margin-bottom:4px;">Sedans</a>
          <a href="/cars.html?body_type=Pick%20up" style="color:#cbd5e1;text-decoration:none;display:block;margin-bottom:4px;">Pickups</a>
          <a href="/cars.html?max_price=8000" style="color:#cbd5e1;text-decoration:none;display:block;margin-bottom:4px;">Under $8,000</a>
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <strong style="color:#fff;display:block;margin-bottom:6px;">Connect With Us</strong>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <a href="https://wa.me/${WA}" target="_blank" rel="noopener" style="background:#25D366;color:#fff;padding:6px 12px;border-radius:16px;text-decoration:none;font-weight:700;">💬 WhatsApp</a>
          <a href="https://facebook.com" target="_blank" rel="noopener" style="background:#1877F2;color:#fff;padding:6px 12px;border-radius:16px;text-decoration:none;font-weight:700;">Facebook</a>
          <a href="https://x.com" target="_blank" rel="noopener" style="background:#000;color:#fff;padding:6px 12px;border-radius:16px;text-decoration:none;font-weight:700;">X (Twitter)</a>
          <a href="https://tiktok.com" target="_blank" rel="noopener" style="background:#111;color:#fff;padding:6px 12px;border-radius:16px;text-decoration:none;font-weight:700;">TikTok</a>
          <a href="https://instagram.com" target="_blank" rel="noopener" style="background:#E1306C;color:#fff;padding:6px 12px;border-radius:16px;text-decoration:none;font-weight:700;">Instagram</a>
        </div>
      </div>

      <div style="border-top:1px solid #334155;padding-top:12px;font-size:0.75rem;color:#94a3b8;">
        📍 Kampala, Uganda · 📞 <a href="tel:+256769634226" style="color:#fff;text-decoration:none;">+256 769 634 226</a><br>
        🕒 Mon – Sat: 8:00 AM – 6:00 PM<br><br>
        Prices shown are estimates in USD and approximate UGX. Confirm final price, duty status, and inspection details with our team.<br><br>
        © ${new Date().getFullYear()} Uganda Car Deals. All rights reserved.
      </div>
    </div>
  `;
  document.body.appendChild(footer);
})();
