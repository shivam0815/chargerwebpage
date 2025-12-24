import React, { useEffect, useMemo, useRef, useState } from "react";
import chargerImg from "./assets/Ecommerce.png";

type Page = "PRODUCT" | "THANKYOU";

export default function App() {
  const [page, setPage] = useState<Page>("PRODUCT");

  // Demo product (single product, no backend)
  const product = useMemo(
    () => ({
      title: "Apple PD Fast Charger",
      price: 499,
      mrp: 999,
      highlights: ["PD Fast Charging", "Multiple Safety Protections", "Compact & Travel Friendly"],
      formUrl: "https://forms.gle/RbbQNbgBYqocStiQ6",
    }),
    []
  );

  return (
    <>
      {page === "PRODUCT" ? (
        <ProductPage
          product={product}
          onBuyNow={() => setPage("THANKYOU")}
        />
      ) : (
        <ThankYouPage
          product={product}
          onBack={() => setPage("PRODUCT")}
        />
      )}
    </>
  );
}

/* -------------------- PRODUCT PAGE -------------------- */

function ProductPage({
  product,
  onBuyNow,
}: {
  product: { title: string; price: number; mrp: number; highlights: string[]; formUrl: string };
  onBuyNow: () => void;
}) {
  useEffect(() => {
    document.title = `${product.title} | Buy Now`;
    upsertMeta(
      "description",
      `Buy ${product.title}. Fast delivery. Simple warranty claim process.`
    );
  }, [product.title]);

  return (
    <div style={pStyles.page}>
      <header style={pStyles.header}>
        <div style={pStyles.brandRow}>
          <div style={pStyles.logoDot} aria-hidden />
          <div>
            <div style={pStyles.brand}>Your Brand</div>
            <div style={pStyles.tag}>Official Product Page</div>
          </div>
        </div>
      </header>

      <main style={pStyles.container}>
        <section style={pStyles.heroCard}>
          <div style={pStyles.heroLeft}>
            <div style={pStyles.badge}>⭐ Best Seller</div>
            <h1 style={pStyles.h1}>{product.title}</h1>
            <p style={pStyles.sub}>
              Reliable fast charging with safety protections. Perfect for daily use.
            </p>

            <div style={pStyles.points}>
              {product.highlights.map((h) => (
                <div key={h} style={pStyles.point}>
                  ✅ {h}
                </div>
              ))}
            </div>

            <div style={pStyles.priceRow}>
              <div style={pStyles.price}>₹{product.price}</div>
              <div style={pStyles.mrp}>₹{product.mrp}</div>
              <div style={pStyles.off}>
                {Math.max(0, Math.round(((product.mrp - product.price) / product.mrp) * 100))}% OFF
              </div>
            </div>

            <button type="button" onClick={onBuyNow} style={pStyles.buyBtn}>
              Buy Now
            </button>

            <div style={pStyles.smallNote}>
              Demo flow: Buy Now → Thank You page (no backend).
            </div>
          </div>

          <div style={pStyles.heroRight}>
            <div style={pStyles.imageBox}>
              <img
  src={chargerImg}
  alt="Apple PD Fast Charger"
  style={pStyles.productImg}
/>

            </div>

            <div style={pStyles.specCard}>
              <div style={pStyles.specTitle}>Quick Specs</div>
              <div style={pStyles.specRow}>
                <span style={pStyles.specK}>Power</span>
                <span style={pStyles.specV}>20W PD</span>
              </div>
              <div style={pStyles.specRow}>
                <span style={pStyles.specK}>Port</span>
                <span style={pStyles.specV}>USB-C</span>
              </div>
              <div style={pStyles.specRow}>
                <span style={pStyles.specK}>Input</span>
                <span style={pStyles.specV}>100–240V</span>
              </div>
              <div style={pStyles.specRow}>
                <span style={pStyles.specK}>Safety</span>
                <span style={pStyles.specV}>OVP/OCP/SCP/OTP</span>
              </div>
            </div>
          </div>
        </section>

        <footer style={pStyles.footer}>© {new Date().getFullYear()} Your Brand</footer>
      </main>
    </div>
  );
}

/* -------------------- THANK YOU PAGE -------------------- */

function ThankYouPage({
  product,
  onBack,
}: {
  product: { title: string; price: number; mrp: number; highlights: string[]; formUrl: string };
  onBack: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    document.title = `Thank You | ${product.title}`;
    upsertMeta(
      "description",
      `Thank you for purchasing ${product.title}. Submit warranty claim using the button below.`
    );
  }, [product.title]);

  // Firecracker burst on page open
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;

    const DPR = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * DPR);
      canvas.height = Math.floor(window.innerHeight * DPR);
      canvas.style.width = "100vw";
      canvas.style.height = "100vh";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      g: number;
      a: number;
      r: number;
      life: number;
      hue: number;
      sparkle: boolean;
    };

    const particles: P[] = [];

    const makeBurst = (cx: number, cy: number, hueBase: number) => {
      const count = 110;
      for (let i = 0; i < count; i++) {
        const ang = rand(0, Math.PI * 2);
        const spd = rand(2.2, 7.6);
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd * rand(0.9, 1.15),
          g: rand(0.045, 0.09),
          a: 1,
          r: rand(1.2, 2.8),
          life: rand(55, 95),
          hue: (hueBase + rand(-25, 25) + 360) % 360,
          sparkle: Math.random() < 0.22,
        });
      }
    };

    for (let b = 0; b < 3; b++) {
      makeBurst(
        window.innerWidth * rand(0.25, 0.75),
        window.innerHeight * rand(0.14, 0.36),
        rand(180, 300)
      );
    }

    const clear = () => ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const draw = () => {
      if (!running) return;

      clear();
      ctx.globalCompositeOperation = "lighter";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.986;
        p.vy *= 0.986;

        p.life -= 1;
        p.a = Math.max(0, Math.min(1, p.life / 95));

        if (p.sparkle && Math.random() < 0.35) p.r = rand(1.0, 3.2);

        ctx.globalAlpha = p.a;

        ctx.fillStyle = `hsla(${p.hue}, 95%, 60%, ${p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `hsla(${p.hue}, 95%, 72%, ${p.a})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.9, p.y - p.vy * 0.9);
        ctx.stroke();

        if (p.life <= 0 || p.y > window.innerHeight + 40) particles.splice(i, 1);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;

      if (particles.length > 0) raf = requestAnimationFrame(draw);
      else {
        running = false;
        clear();
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      clear();
    };
  }, []);

  const onClaim = () => {
    window.open(product.formUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div style={tStyles.page}>
      <canvas ref={canvasRef} style={tStyles.fireCanvas} aria-hidden />

      <main style={tStyles.container}>
        <section style={tStyles.hero}>
          <div style={tStyles.badge}>✅ Purchase Confirmed</div>
          <h1 style={tStyles.h1}>Thank You!</h1>
          <p style={tStyles.subtitle}>
            Your <b>{product.title}</b> purchase is confirmed.
          </p>

          <div style={tStyles.card}>
            <div style={tStyles.tipTitle}>Usage Tips</div>
            <ul style={tStyles.ul}>
              <li>Use original or PD-supported cable</li>
              <li>Do not use damaged cables</li>
              <li>Avoid charging in extreme heat</li>
            </ul>

            <div style={tStyles.note}>
              <b>Warranty:</b> Keep bill ready (photo/PDF). Click below to claim.
            </div>
          </div>

          <button type="button" onClick={onClaim} style={tStyles.claimBtn}>
            Claim Warranty
          </button>

          <button type="button" onClick={onBack} style={tStyles.backBtn}>
            ← Back to Product
          </button>
        </section>

        <footer style={tStyles.footer}>© {new Date().getFullYear()} Your Brand</footer>
      </main>
    </div>
  );
}

/* -------------------- helpers -------------------- */

function upsertMeta(name: string, content: string) {
  const meta =
    (document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement) ||
    document.createElement("meta");
  meta.setAttribute("name", name);
  meta.setAttribute("content", content);
  if (!meta.parentNode) document.head.appendChild(meta);
}

/* -------------------- styles -------------------- */

const pStyles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(1200px 600px at 20% 0%, rgba(56,189,248,.16), transparent 60%), #0b1220",
    color: "#fff",
    padding: 18,
    boxSizing: "border-box",
  },
  header: { maxWidth: 1000, margin: "0 auto 12px auto" },
  brandRow: { display: "flex", alignItems: "center", gap: 10 },
  logoDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    background: "linear-gradient(135deg, rgba(56,189,248,1), rgba(167,139,250,1))",
    boxShadow: "0 0 0 4px rgba(56,189,248,0.12)",
  },
  brand: { fontWeight: 950, letterSpacing: 0.2 },
  tag: { fontSize: 12, color: "#cbd5f5" },

  container: { maxWidth: 1000, margin: "0 auto" },

  heroCard: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 16,
    background: "rgba(2,6,23,.72)",
    borderRadius: 20,
    padding: 18,
    border: "1px solid rgba(255,255,255,0.10)",
    boxShadow: "0 14px 40px rgba(0,0,0,.35)",
  },

  heroLeft: {},
  heroRight: { display: "flex", flexDirection: "column", gap: 12 },

  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "6px 10px",
    borderRadius: 999,
    background: "rgba(56,189,248,0.12)",
    border: "1px solid rgba(56,189,248,0.22)",
    color: "#e2f3ff",
    fontSize: 12,
    fontWeight: 900,
    width: "fit-content",
  },

  h1: { margin: "10px 0 6px 0", fontSize: 36, fontWeight: 950, letterSpacing: -0.6 },
  sub: { margin: 0, color: "#cbd5f5", lineHeight: 1.6, maxWidth: 560 },

  points: { marginTop: 12, display: "grid", gap: 8 },
  point: {
    padding: "10px 12px",
    borderRadius: 14,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.10)",
    color: "#e5e7eb",
    fontWeight: 700,
  },

  priceRow: { display: "flex", alignItems: "baseline", gap: 10, marginTop: 14, flexWrap: "wrap" },
  price: { fontSize: 28, fontWeight: 950 },
  mrp: { fontSize: 16, color: "#94a3b8", textDecoration: "line-through" },
  off: {
    fontSize: 12,
    fontWeight: 950,
    padding: "6px 10px",
    borderRadius: 999,
    background: "rgba(167,139,250,0.12)",
    border: "1px solid rgba(167,139,250,0.22)",
    color: "#eef2ff",
  },
productImg: {
  width: "100%",
  height: 260,
  objectFit: "contain",
  background: "#fff",
  borderRadius: 16,
  padding: 16,
},

  buyBtn: {
    marginTop: 14,
    cursor: "pointer",
    color: "#0b1220",
    background: "linear-gradient(135deg, rgba(56,189,248,1), rgba(167,139,250,1))",
    padding: "14px 14px",
    borderRadius: 14,
    fontSize: 15,
    fontWeight: 950,
    border: "1px solid rgba(255,255,255,0.18)",
    width: "100%",
    maxWidth: 320,
  },
  smallNote: { marginTop: 10, fontSize: 12, color: "#cbd5f5" },

  imageBox: {
    borderRadius: 18,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
  },
  imgFake: {
    height: 260,
    display: "grid",
    placeItems: "center",
    position: "relative",
  },
  imgTop: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(500px 240px at 40% 20%, rgba(56,189,248,.20), transparent 60%), radial-gradient(500px 240px at 70% 70%, rgba(167,139,250,.18), transparent 60%)",
  },
  imgText: { position: "relative", fontWeight: 950, opacity: 0.9 },
  imgText2: { position: "relative", marginTop: 6, fontSize: 12, color: "#cbd5f5" },

  specCard: {
    borderRadius: 18,
    padding: 14,
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
  },
  specTitle: { fontWeight: 950, marginBottom: 10, color: "#e2e8f0" },
  specRow: { display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" },
  specK: { color: "#cbd5f5", fontSize: 13, fontWeight: 800 },
  specV: { color: "#e5e7eb", fontSize: 13, fontWeight: 900 },

  footer: { marginTop: 14, textAlign: "center", fontSize: 12, color: "#94a3b8" },
};

const tStyles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(1200px 600px at 20% 0%, rgba(56,189,248,.18), transparent 60%), #0b1220",
    color: "#fff",
    padding: 18,
    boxSizing: "border-box",
    position: "relative",
    overflowX: "hidden",
  },
  fireCanvas: { position: "fixed", inset: 0, zIndex: 50, pointerEvents: "none" },

  container: { maxWidth: 900, margin: "0 auto" },

  hero: {
    borderRadius: 22,
    background:
      "linear-gradient(135deg, rgba(2,6,23,.92), rgba(2,6,23,.55)), radial-gradient(900px 420px at 80% 10%, rgba(167,139,250,.18), transparent 60%)",
    border: "1px solid rgba(255,255,255,0.10)",
    boxShadow: "0 18px 55px rgba(0,0,0,.45)",
    padding: 18,
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px 10px",
    borderRadius: 999,
    background: "rgba(56,189,248,0.12)",
    border: "1px solid rgba(56,189,248,0.22)",
    color: "#e2f3ff",
    fontSize: 12,
    fontWeight: 900,
    width: "fit-content",
  },
  h1: { fontSize: 44, margin: "10px 0 6px 0", fontWeight: 950, letterSpacing: -0.6 },
  subtitle: { margin: 0, color: "#cbd5f5", lineHeight: 1.6, maxWidth: 820 },

  card: {
    marginTop: 14,
    background: "rgba(2,6,23,.72)",
    borderRadius: 18,
    padding: 16,
    border: "1px solid rgba(255,255,255,0.10)",
    boxShadow: "0 10px 30px rgba(0,0,0,.35)",
  },
  tipTitle: { fontWeight: 950, marginBottom: 8, color: "#e2e8f0" },
  ul: { marginTop: 0, marginBottom: 0, paddingLeft: 18, lineHeight: 1.75, color: "#e5e7eb" },
  note: {
    marginTop: 12,
    padding: "12px 14px",
    borderRadius: 14,
    background: "rgba(167,139,250,0.10)",
    border: "1px solid rgba(167,139,250,0.22)",
    color: "#eef2ff",
    lineHeight: 1.6,
  },

  claimBtn: {
    marginTop: 14,
    width: "100%",
    cursor: "pointer",
    color: "#0b1220",
    background: "linear-gradient(135deg, rgba(56,189,248,1), rgba(167,139,250,1))",
    padding: "14px 14px",
    borderRadius: 14,
    fontSize: 15,
    fontWeight: 950,
    border: "1px solid rgba(255,255,255,0.18)",
  },
  backBtn: {
    marginTop: 10,
    width: "fit-content",
    cursor: "pointer",
    color: "#e5e7eb",
    background: "rgba(255,255,255,0.06)",
    padding: "10px 12px",
    borderRadius: 12,
    fontSize: 13,
    fontWeight: 900,
    border: "1px solid rgba(255,255,255,0.12)",
  },

  footer: { marginTop: 14, textAlign: "center", fontSize: 12, color: "#94a3b8" },
};
