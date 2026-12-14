/**
 * Live Dual-Rail Payment & Instant Delivery Engine
 * Connected straight to:
 *  - PayPal / Credit & Debit Card Checkout: joshuaeasley0204@gmail.com
 *  - Venmo Instant Pay: @jimmyjhon321
 */
(function () {
  const MERCHANT_PAYPAL = "joshuaeasley0204@gmail.com";
  const MERCHANT_VENMO = "jimmyjhon321";
  const SITE_ORIGIN = "https://ezo321.github.io";

  const CATALOG = {
    "local-site-150": {
      title: "24-Hour Custom Local Business Website & Lead-Capture Launch",
      price: "150.00",
      type: "service",
      summary: "Complete mobile-first website customized with your business name, logo, city SEO, click-to-call/SMS bar & interactive quote estimator within 24 hours."
    },
    "shorts-trial-35": {
      title: "Starter 4-Clip Viral Shorts Pack (24-Hour Delivery)",
      price: "35.00",
      type: "service",
      summary: "4 vertical 1080x1920 Shorts cut from your YouTube/podcast video with cold-open hooks, kinetic captions, top banners & SEO titles."
    },
    "shorts-pack-75": {
      title: "Pro 10-Clip Viral Shorts & Reels Pack (24-Hour Delivery)",
      price: "75.00",
      type: "service",
      summary: "10 high-retention 1080x1920 vertical clips + cold-open hooks + kinetic captions + YouTube/TikTok/Reels titles & pinned CTAs."
    },
    "shorts-retainer-195": {
      title: "Monthly Creator Growth Retainer (30 Viral Shorts/Mo)",
      price: "195.00",
      type: "service",
      summary: "30 vertical captioned clips per month (cross-formatted for YouTube Shorts, TikTok & Instagram Reels) with priority 24h turnaround."
    },
    "roblox-custom-100": {
      title: "24-Hour Custom Hardened Roblox Game Core Loop Commission",
      price: "100.00",
      type: "service",
      summary: "Custom-configured session-locked DataStore, rate-limited anti-exploit remotes, 2026 odds-compliant crates, promo codes, rebirths & UI wired into your .rbxl."
    },
    "roblox-kit-29": {
      title: "Roblox Pro Systems Kit 2026 (.RBXL + Rojo Source ZIP)",
      price: "29.00",
      type: "digital",
      downloadPath: "vault-dl/rblx-pro-9f3a2c/Roblox-Pro-Systems-Kit-2026.zip",
      summary: "Instant ZIP download: Verified --!strict Luau framework (DataService, NetService, MonetizationService, RewardsService, UIController + .rbxl)."
    },
    "ai-vault-19": {
      title: "52-System AI Viral Shorts, Clipping & UGC Prompt Vault",
      price: "19.00",
      type: "digital",
      downloadPath: "vault-dl/aivault-7b4e1d/AI-Viral-Shorts-UGC-Vault-2026.zip",
      summary: "Instant ZIP download: Offline/web Interactive Prompt Vault App + 52 customizable viral scripts/hooks + n8n YouTube-to-Shorts workflow JSON."
    },
    "saas-kit-24": {
      title: "Micro-SaaS Launchpad Boilerplate (Cloudflare Worker + Stripe KV)",
      price: "24.00",
      type: "digital",
      downloadPath: "vault-dl/saaskit-4c8d9e/Micro-SaaS-Launchpad-Boilerplate-2026.zip",
      summary: "Instant ZIP download: Dark SaaS landing page, metered app studio, and zero-dependency Cloudflare Worker with Stripe HMAC webhook license keys."
    },
    "agency-sites-39": {
      title: "3-Niche Local Business Website Agency Pack (HTML + Dynamic ?biz= Engine)",
      price: "39.00",
      type: "digital",
      downloadPath: "vault-dl/agencypack-6e2f5a/Local-Business-Website-Agency-Kit-2026.zip",
      summary: "Instant ZIP download: Complete Auto Detailing, Roofing & Landscaping templates with dynamic URL client personalization + agency cold-pitch scripts."
    },
    "all-access-59": {
      title: "2026 All-Access 4-Kit Agency, SaaS & Game-Dev Mega Bundle",
      price: "59.00",
      type: "bundle",
      summary: "Instant download of ALL FOUR commercial ZIP kits (Roblox Pro Systems Kit + AI Viral Vault + Micro-SaaS Boilerplate + 3-Niche Local Agency Website Pack) + ClipHook Pro Key!"
    },
    "cliphook-pro-19": {
      title: "ClipHook Studio Pro — Lifetime Unlimited License Key",
      price: "19.00",
      type: "license",
      licenseKey: "PRO-2026-UNLIMITED-VIP",
      summary: "Unlocks unlimited daily AI viral hook, script, Whop clipping & creator DM generations inside ClipHook Studio Pro forever."
    }
  };

  window.CASHFLOW_CATALOG = CATALOG;

  function ensureModal() {
    if (document.getElementById("cfPayModal")) return;
    const style = document.createElement("style");
    style.textContent = `
      .cf-modal-overlay {
        display:none; position:fixed; inset:0; background:rgba(3,6,15,0.84);
        backdrop-filter:blur(6px); z-index:99999; align-items:center; justify-content:center; padding:18px;
        font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      }
      .cf-modal-card {
        background:#0f172a; border:1px solid #28385e; border-radius:20px;
        max-width:490px; width:100%; padding:28px; color:#f8fafc; box-shadow:0 24px 60px rgba(0,0,0,0.65);
        position:relative;
      }
      .cf-close {
        position:absolute; top:16px; right:18px; background:none; border:none;
        color:#94a3b8; font-size:22px; cursor:pointer;
      }
      .cf-badge {
        display:inline-block; font-size:11px; font-weight:800; letter-spacing:0.06em;
        text-transform:uppercase; padding:4px 10px; border-radius:999px;
        background:rgba(16,185,129,0.16); color:#6ee7b7; border:1px solid rgba(16,185,129,0.38); margin-bottom:10px;
      }
      .cf-price-line {
        display:flex; justify-content:space-between; align-items:baseline;
        background:#090e1c; border:1px solid #1e293b; border-radius:12px; padding:14px 16px; margin:16px 0;
      }
      .cf-pay-btn {
        display:flex; align-items:center; justify-content:center; gap:10px;
        width:100%; padding:14px 18px; border-radius:12px; font-weight:800; font-size:15px;
        text-decoration:none; cursor:pointer; border:none; margin-bottom:11px; transition:transform 0.12s, opacity 0.12s;
      }
      .cf-pay-btn:hover { transform:translateY(-1px); opacity:0.96; }
      .cf-paypal { background:linear-gradient(135deg,#ffc439,#f59e0b); color:#111827; }
      .cf-venmo { background:linear-gradient(135deg,#008cff,#0066cc); color:#ffffff; }
      .cf-after-venmo {
        display:block; text-align:center; font-size:12.5px; color:#93c5fd;
        text-decoration:underline; margin-top:6px; cursor:pointer;
      }
      .cf-trust {
        margin-top:14px; padding-top:12px; border-top:1px solid #1e293b;
        font-size:12px; color:#94a3b8; text-align:center;
      }
    `;
    document.head.appendChild(style);

    const div = document.createElement("div");
    div.id = "cfPayModal";
    div.className = "cf-modal-overlay";
    div.innerHTML = `
      <div class="cf-modal-card">
        <button class="cf-close" onclick="document.getElementById('cfPayModal').style.display='none'">✕</button>
        <span class="cf-badge" id="cfBadge">INSTANT SECURE CHECKOUT</span>
        <h3 id="cfTitle" style="font-size:20px;line-height:1.3;margin-bottom:8px;"></h3>
        <p id="cfSummary" style="font-size:13.5px;color:#94a3b8;line-height:1.5;"></p>
        <div class="cf-price-line">
          <span style="font-size:13px;color:#cbd5e1;font-weight:600;">Total Due (One-Time USD)</span>
          <span id="cfPrice" style="font-size:28px;font-weight:900;color:#10b981;"></span>
        </div>
        <a id="cfPaypalLink" class="cf-pay-btn cf-paypal" target="_blank" rel="noopener">
          💳 Pay with PayPal / Debit or Credit Card →
        </a>
        <a id="cfVenmoLink" class="cf-pay-btn cf-venmo" target="_blank" rel="noopener">
          ⚡ Pay Instantly with Venmo (@${MERCHANT_VENMO}) →
        </a>
        <a id="cfVenmoDone" class="cf-after-venmo">
          Already completed Venmo or PayPal payment? Click here for instant delivery / order intake →
        </a>
        <div class="cf-trust">
          🔒 Protected by PayPal Buyer Protection · Instant Automated Delivery & 24h Turnaround Support (${MERCHANT_PAYPAL})
        </div>
      </div>
    `;
    div.addEventListener("click", (e) => {
      if (e.target === div) div.style.display = "none";
    });
    document.body.appendChild(div);
  }

  window.openCheckout = function (sku, customNote) {
    const item = CATALOG[sku];
    if (!item) return;
    ensureModal();

    const titleWithNote = customNote ? `${item.title} (${customNote})` : item.title;
    const returnUrl = `${SITE_ORIGIN}/delivery.html?sku=${encodeURIComponent(sku)}&ref=${encodeURIComponent(customNote || "direct")}`;
    const cancelUrl = window.location.href;

    const paypalUrl =
      `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick` +
      `&business=${encodeURIComponent(MERCHANT_PAYPAL)}` +
      `&item_name=${encodeURIComponent(titleWithNote)}` +
      `&item_number=${encodeURIComponent(sku)}` +
      `&amount=${encodeURIComponent(item.price)}` +
      `&currency_code=USD` +
      `&no_shipping=1` +
      `&return=${encodeURIComponent(returnUrl)}` +
      `&cancel_return=${encodeURIComponent(cancelUrl)}`;

    const venmoUrl =
      `https://venmo.com/${MERCHANT_VENMO}?txn=pay` +
      `&amount=${encodeURIComponent(item.price)}` +
      `&note=${encodeURIComponent(titleWithNote)}`;

    document.getElementById("cfBadge").textContent =
      item.type === "service" ? "⚡ 24-HOUR EXPRESS SERVICE ORDER" : "📦 INSTANT DIGITAL DOWNLOAD";
    document.getElementById("cfTitle").textContent = titleWithNote;
    document.getElementById("cfSummary").textContent = item.summary;
    document.getElementById("cfPrice").textContent = `$${item.price}`;
    document.getElementById("cfPaypalLink").href = paypalUrl;
    document.getElementById("cfVenmoLink").href = venmoUrl;
    document.getElementById("cfVenmoDone").href = `/delivery.html?sku=${encodeURIComponent(sku)}&ref=${encodeURIComponent(customNote || "venmo")}`;

    document.getElementById("cfPayModal").style.display = "flex";
  };
})();
