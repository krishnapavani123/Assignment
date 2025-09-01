import React, { useState } from "react";
import "./index.css";

const GALLERY = [
  "https://res.cloudinary.com/duk9ishub/image/upload/v1756704426/Screenshot_2025-09-01_105555_yl550l.png",
  "https://res.cloudinary.com/duk9ishub/image/upload/v1756704447/Screenshot_2025-09-01_105540_v4j01v.png",
  "https://res.cloudinary.com/duk9ishub/image/upload/v1756704506/Screenshot_2025-09-01_105520_hzhx9a.png",
  "https://res.cloudinary.com/duk9ishub/image/upload/v1756704515/Screenshot_2025-09-01_105424_i2imfu.png",
  "https://res.cloudinary.com/duk9ishub/image/upload/v1756704516/Screenshot_2025-09-01_105444_l3t6fu.png",
  "https://res.cloudinary.com/duk9ishub/image/upload/v1756705059/Screenshot_2025-08-31_231237_lwz8db.png"
];

export default function Honey() {
  const [activeImg, setActiveImg] = useState(GALLERY[0]);
  const [selectedVariant, setSelectedVariant] = useState("125g");
  const [payment, setPayment] = useState("one-time");
  const [qty, setQty] = useState(1);

  return (
    <div className="product-page">
      <header className="site-header">
        <button className="hamburger">☰</button>
        <img
          className="logo"
          src="https://res.cloudinary.com/duk9ishub/image/upload/v1756704477/Screenshot_2025-09-01_105501_rtmvj6.png"
          alt="brand"
        />
        <div className="icons">🔍 👤 🛒</div>
      </header>

      <main className="product-hero">
        {/* LEFT: Gallery */}
        <section className="gallery">
          <div className="main-frame">
            <button className="arrow left">‹</button>
            <div className="artboard">
              <img src={activeImg} alt="product" className="main-img" />
            </div>
            <button className="arrow right">›</button>
          </div>

          <div className="thumb-grid">
            {GALLERY.map((src) => (
              <button
                key={src}
                className={`thumb ${activeImg === src ? "selected" : ""}`}
                onClick={() => setActiveImg(src)}
                aria-label="thumbnail"
              >
                <img src={src} alt="thumb" />
              </button>
            ))}
          </div>
        </section>

        {/* RIGHT: Product info */}
        <aside className="product-info">
          <h1 className="title">Manuka Honey</h1>

          <div className="metrics">
            <div className="umf">UMF™ <span className="big">24+</span></div>
            <div className="mgo">MGO <span className="big">1122+</span></div>
          </div>

          <details className="what-is">
            <summary>What is UMF and MGO?</summary>
            <div className="what-card">
              <strong>UMF</strong> is the strength and purity rating of Manuka honey. <br />
              <strong>MGO</strong> is the antibacterial compound count. Higher = stronger.
            </div>
          </details>

          <div className="subheading">
            <div className="name">The Optimiser</div>
            <div className="rating">★★★★★ <span className="reviews">825 reviews</span></div>
          </div>

          <p className="desc">
            For those times in life when quality comes first. This pure UMF™ 24+ Manuka Honey is powerfully
            active, sourced from wild and rugged locations around Aotearoa New Zealand and great for almost all uses.
          </p>

          <div className="badges">
            <img src={GALLERY[5]} alt="badge" />
            <img src={GALLERY[4]} alt="badge" />
            <img src={GALLERY[3]} alt="badge" />
          </div>

          {/* SIZE / VARIANTS */}
          <div className="section">
            <div className="label smallcaps">SIZE (SELECT ONE)</div>
            <div className="variant-row">
              {["125g", "250g", "500g"].map((v) => (
                <button
                  key={v}
                  className={`variant ${selectedVariant === v ? "active" : ""}`}
                  onClick={() => setSelectedVariant(v)}
                >
                  <img src={GALLERY[0]} alt={v} />
                  <span>{v}</span>
                </button>
              ))}
            </div>
          </div>

          {/* PAYMENT */}
          <div className="section">
            <div className="label smallcaps">PAYMENT OPTIONS (SELECT ONE)</div>
            <div className="payment-pill">
              <button
                className={`pill ${payment === "one-time" ? "selected" : ""}`}
                onClick={() => setPayment("one-time")}
              >
                One-time purchase <span className="price">$55.88</span>
              </button>
              <button
                className={`pill ${payment === "sub" ? "selected" : ""}`}
                onClick={() => setPayment("sub")}
              >
                Subscribe & save 20% <span className="price">$44.70</span>
              </button>
            </div>
          </div>

          {/* QTY + ADD */}
          <div className="section cart-row">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <div className="count">{qty}</div>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>

            <button className="add-cart">ADD TO CART</button>
          </div>

          {/* BUNDLE */}
          <div className="bundle">
            <div className="bundle-strip">
              <div className="bundle-items">
                <div className="bundle-card">
                  <img src={GALLERY[0]} alt="b1" />
                  <div className="b-label">UMF 20+</div>
                </div>
                <div className="plus">＋</div>
                <div className="bundle-card">
                  <img src={GALLERY[1]} alt="b2" />
                  <div className="b-label">UMF 24+</div>
                </div>
                <div className="plus">＋</div>
                <div className="bundle-card">
                  <div className="spoon">🥄</div>
                  <div className="b-label">Wooden Spoon</div>
                </div>
              </div>

              <div className="bundle-cta">
                <div className="bundle-price">
                  <span className="old">$478.75 USD</span>
                  <span className="new">$430.88 USD</span>
                </div>
                <button className="bundle-btn">ADD BUNDLE TO CART</button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <footer className="site-footer">
        <small>Free delivery on orders over $30 • Estimated delivery 3–5 days</small>
      </footer>
    </div>
  );
}
