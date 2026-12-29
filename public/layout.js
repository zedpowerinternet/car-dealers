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

(function () {
  if (localStorage.getItem('lead_popup_dismissed') === '1') return;
  setTimeout(() => {
    const box = document.createElement('div');
    box.id = 'leadPopup';
    box.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;';
    box.innerHTML = `
      <div style="background:#fff;border-radius:14px;max-width:420px;width:100%;padding:18px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,0.3);">
        <button onclick="closeLeadPopup()" style="position:absolute;top:8px;right:12px;background:none;border:none;font-size:1.2rem;cursor:pointer;">✕</button>
        <div style="font-size:0.7rem;font-weight:800;color:#e60012;text-transform:uppercase;margin-bottom:4px;">Free Checklist</div>
        <h3 style="font-size:1.05rem;margin-bottom:6px;color:#0f172a;">How to Buy a Used Car in Uganda Without Losing Money</h3>
        <p style="font-size:0.8rem;color:#475569;margin-bottom:10px;">Enter your email to unlock our 5-point URA duty & inspection checklist — free.</p>
        <input id="lpName" placeholder="Your Name (optional)" style="width:100%;padding:9px;border:1px solid #e2e8f0;border-radius:8px;font-size:0.84rem;margin-bottom:6px;">
        <input id="lpEmail" type="email" placeholder="Your Email *" style="width:100%;padding:9px;border:1px solid #e2e8f0;border-radius:8px;font-size:0.84rem;margin-bottom:6px;">
        <input id="lpPhone" placeholder="WhatsApp / Phone (optional)" style="width:100%;padding:9px;border:1px solid #e2e8f0;border-radius:8px;font-size:0.84rem;margin-bottom:10px;">
        <button onclick="submitLeadPopup()" style="width:100%;background:#e60012;color:#fff;border:none;padding:11px;border-radius:22px;font-weight:800;cursor:pointer;">Unlock Free Checklist</button>
        <div id="lpMsg" style="font-size:0.78rem;margin-top:8px;color:#166534;"></div>
      </div>`;
    document.body.appendChild(box);

    window.closeLeadPopup = function () {
      localStorage.setItem('lead_popup_dismissed', '1');
      box.remove();
    };

    window.submitLeadPopup = async function () {
      const name = document.getElementById('lpName').value.trim();
      const email = document.getElementById('lpEmail').value.trim();
      const phone = document.getElementById('lpPhone').value.trim();
      if (!email) { alert('Enter your email'); return; }
      try {
        const res = await fetch('https://lead-newsletter.onrender.com/api/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, source: 'car-dealers-popup', magnet_id: 1 })
        });
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem('lead_popup_dismissed', '1');
          document.getElementById('lpMsg').innerHTML = `✅ <strong>Unlocked!</strong> Check your WhatsApp or <a href="${data.whatsapp_url}" target="_blank" style="color:#e60012;font-weight:700;">tap here to confirm</a>.`;
        } else {
          document.getElementById('lpMsg').textContent = data.error || 'Failed';
        }
      } catch (e) {
        document.getElementById('lpMsg').textContent = 'Network error — try again';
      }
    };
  }, 5000);
})();
