import { useState, useMemo } from "react";
import { ShoppingCart, X, Plus, Minus, Trash2, Search, ChevronRight, Star } from "lucide-react";

const PRODUCTS = [
  { id: 1, name: "Vase Céramique Artisanal", category: "decoration", price: 24900, bg: "#E9DDD2", emoji: "🏺", desc: "Fait main, finition mate, tons naturels", rating: 4.8, reviews: 34 },
  { id: 2, name: "Lampe de Table Dorée", category: "decoration", price: 45000, bg: "#F5ECD5", emoji: "💡", desc: "Pied métal doré brossé, abat-jour velours crème", rating: 4.7, reviews: 21 },
  { id: 3, name: "Miroir Rond en Rotin", category: "decoration", price: 38000, bg: "#E0EADA", emoji: "🪞", desc: "Cadre rotin tressé naturel, Ø 60 cm", rating: 4.9, reviews: 47 },
  { id: 4, name: "Tableau Abstrait XL", category: "decoration", price: 52000, bg: "#D8E0EC", emoji: "🖼️", desc: "Impression haute résolution sur toile, 80×60 cm", rating: 4.5, reviews: 18 },
  { id: 5, name: "Bougeoir en Laiton", category: "decoration", price: 18500, bg: "#F2E8D4", emoji: "🕯️", desc: "Laiton patiné, style art déco, lot de 3", rating: 4.6, reviews: 29 },
  { id: 6, name: "Canapé 3 Places Velours", category: "meubles", price: 285000, bg: "#E2D3E8", emoji: "🛋️", desc: "Velours côtelé gris perle, pieds chêne massif", rating: 4.8, reviews: 52 },
  { id: 7, name: "Table Basse Design", category: "meubles", price: 95000, bg: "#EBDDD4", emoji: "🪵", desc: "Plateau bois massif et verre trempé 10 mm", rating: 4.6, reviews: 38 },
  { id: 8, name: "Bibliothèque Modulable", category: "meubles", price: 145000, bg: "#D8EBDE", emoji: "📚", desc: "5 étagères ajustables, finition noyer", rating: 4.7, reviews: 24 },
  { id: 9, name: "Lit Queen Capitonné", category: "meubles", price: 320000, bg: "#DDE8F0", emoji: "🛏️", desc: "Tête de lit tissu bouclé, structure bois, 160×200", rating: 4.9, reviews: 61 },
  { id: 10, name: "Chaise Scandinave", category: "meubles", price: 48000, bg: "#EDE8D8", emoji: "🪑", desc: "Assise laine bouillie, pieds hêtre naturel", rating: 4.5, reviews: 43 },
  { id: 11, name: "Réfrigérateur No-Frost", category: "electromenager", price: 420000, bg: "#D8ECF2", emoji: "🧊", desc: "Samsung 400 L, No-Frost intégral, classe A++", rating: 4.7, reviews: 33 },
  { id: 12, name: "Machine à Café Barista", category: "electromenager", price: 89000, bg: "#F2EAD8", emoji: "☕", desc: "15 bars, buse vapeur, broyeur intégré", rating: 4.9, reviews: 77 },
  { id: 13, name: "Micro-ondes Combiné", category: "electromenager", price: 75000, bg: "#E4EDD8", emoji: "📡", desc: "25 L, mode gril + convection, inox, 900 W", rating: 4.4, reviews: 19 },
  { id: 14, name: "Robot Aspirateur", category: "electromenager", price: 135000, bg: "#EDD8E8", emoji: "🤖", desc: "Cartographie laser, autonomie 180 min, app Wi-Fi", rating: 4.8, reviews: 55 },
  { id: 15, name: "Lave-vaisselle 12 Couverts", category: "electromenager", price: 195000, bg: "#D8E4EF", emoji: "🍽️", desc: "12 couverts, classe A, 6 programmes, semi-intégrable", rating: 4.6, reviews: 28 },
];

const CATEGORIES = [
  { id: "all", label: "Tout voir", icon: "✨" },
  { id: "decoration", label: "Décoration", icon: "🏺" },
  { id: "meubles", label: "Meubles", icon: "🛋️" },
  { id: "electromenager", label: "Électroménager", icon: "⚡" },
];

const SORT_OPTIONS = [
  { value: "default", label: "Par défaut" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
  { value: "rating", label: "Mieux notés" },
];

const fmt = (p) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "XAF", maximumFractionDigits: 0 }).format(p).replace("XAF", "").trim() + " XAF";

const Stars = ({ rating }) => (
  <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star key={i} size={11} fill={i <= Math.round(rating) ? "#D4831A" : "none"} color={i <= Math.round(rating) ? "#D4831A" : "#C8BFB4"} />
    ))}
    <span style={{ fontSize: 12, color: "#8C8078", marginLeft: 2 }}>{rating}</span>
  </span>
);

export default function Boutique() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [toast, setToast] = useState(null);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
    setToast(product.name);
    setTimeout(() => setToast(null), 2200);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (search === "" || p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()))
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, search, sort]);

  const A = "#B85733";
  const AL = "#FAF1EC";
  const DARK = "#1A1410";
  const MID = "#6B5E55";
  const BG = "#FAF6F1";
  const CARD = "#FFFFFF";
  const LINE = "#EDE8E0";

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: BG, minHeight: "100vh" }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        body{background:${BG}}
        .pill{transition:all 0.18s;cursor:pointer;border:none;font-family:inherit}
        .pill:hover{transform:translateY(-1px)}
        .pc{transition:all 0.22s;cursor:default}
        .pc:hover{transform:translateY(-5px);box-shadow:0 12px 32px rgba(0,0,0,0.1)}
        .btn-add{transition:all 0.15s;cursor:pointer;border:none;font-family:inherit}
        .btn-add:hover{filter:brightness(0.9);transform:scale(1.02)}
        .btn-add:active{transform:scale(0.97)}
        input:focus,select:focus{outline:none;border-color:${A}!important}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:${LINE};border-radius:4px}
        @keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
        @keyframes fadeDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        .toast{animation:fadeDown 0.3s ease}
      `}</style>

      {/* Toast */}
      {toast && (
        <div className="toast" style={{ position: "fixed", top: 80, left: "50%", transform: "translateX(-50%)", background: DARK, color: "white", padding: "10px 20px", borderRadius: 32, fontSize: 13, zIndex: 999, whiteSpace: "nowrap", pointerEvents: "none" }}>
          ✓ &nbsp;<strong>{toast}</strong> ajouté au panier
        </div>
      )}

      {/* Header */}
      <header style={{ background: DARK, height: 64, padding: "0 2.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ letterSpacing: 3, fontSize: 22, fontWeight: 700, color: "#FFF" }}>
          MAISON<span style={{ color: "#C98055" }}>LUXE</span>
        </div>
        <nav style={{ display: "flex", gap: 28 }}>
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => setCategory(c.id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, letterSpacing: 1.5, fontFamily: "inherit", color: category === c.id ? "#C98055" : "#9A8E87", transition: "color 0.2s", fontWeight: category === c.id ? 700 : 400 }}>
              {c.label.toUpperCase()}
            </button>
          ))}
        </nav>
        <button onClick={() => setCartOpen(true)} style={{ background: cartCount > 0 ? A : "transparent", border: `1px solid ${cartCount > 0 ? A : "#555"}`, borderRadius: 32, padding: "8px 18px", color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontFamily: "inherit", transition: "all 0.2s" }}>
          <ShoppingCart size={15} />
          {cartCount > 0 ? `${cartCount} article${cartCount > 1 ? "s" : ""}` : "Panier"}
        </button>
      </header>

      {/* Hero */}
      <div style={{ background: `linear-gradient(140deg, #2A1A0E 0%, #1A1410 55%, #0E1420 100%)`, padding: "3.5rem 2.5rem 4rem", textAlign: "center" }}>
        <p style={{ color: "#C98055", fontSize: 11, letterSpacing: 5, marginBottom: 14 }}>COLLECTION 2025</p>
        <h1 style={{ fontSize: 52, fontWeight: 700, color: "#FFF", lineHeight: 1.15, marginBottom: 14 }}>
          L'Art de Vivre<br />
          <em style={{ color: "#C98055", fontStyle: "italic" }}>à la Maison</em>
        </h1>
        <p style={{ color: "#9A8E87", fontSize: 16, maxWidth: 460, margin: "0 auto 2.5rem", lineHeight: 1.7, fontFamily: "system-ui" }}>
          Décoration, meubles et électroménager sélectionnés pour sublimer votre intérieur au quotidien.
        </p>
        <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.08)", borderRadius: 40, padding: "3px 3px 3px 20px", gap: 8, alignItems: "center", border: "1px solid rgba(255,255,255,0.12)" }}>
          <Search size={15} color="#9A8E87" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un article…" style={{ background: "none", border: "none", color: "white", fontSize: 14, width: 260, fontFamily: "system-ui" }} />
          {search && <button onClick={() => setSearch("")} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%", width: 26, height: 26, cursor: "pointer", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={13} /></button>}
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ padding: "1.5rem 2.5rem", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", borderBottom: `1px solid ${LINE}` }}>
        {CATEGORIES.map((c) => (
          <button key={c.id} className="pill" onClick={() => setCategory(c.id)} style={{ padding: "8px 20px", borderRadius: 32, fontSize: 13, fontFamily: "system-ui", background: category === c.id ? A : CARD, color: category === c.id ? "white" : MID, border: `1px solid ${category === c.id ? A : LINE}` }}>
            {c.icon} {c.label}
          </button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 13, color: MID, fontFamily: "system-ui" }}>{filtered.length} article{filtered.length > 1 ? "s" : ""}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ border: `1px solid ${LINE}`, borderRadius: 8, padding: "7px 12px", fontSize: 13, fontFamily: "system-ui", background: CARD, color: DARK, cursor: "pointer" }}>
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {/* Grid */}
      <main style={{ maxWidth: 1180, margin: "0 auto", padding: "2.5rem 2rem 4rem" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "5rem 0", color: MID }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 18, fontFamily: "system-ui" }}>Aucun article trouvé pour "<strong>{search}</strong>"</p>
            <button onClick={() => { setSearch(""); setCategory("all"); }} style={{ marginTop: 16, background: A, border: "none", color: "white", padding: "10px 24px", borderRadius: 32, cursor: "pointer", fontSize: 14, fontFamily: "system-ui" }}>
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 24 }}>
            {filtered.map((p) => {
              const inCart = cart.find((i) => i.id === p.id);
              return (
                <div key={p.id} className="pc" style={{ background: CARD, borderRadius: 18, overflow: "hidden", border: `1px solid ${LINE}` }}>
                  <div style={{ height: 195, background: p.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 68, position: "relative" }}>
                    {p.emoji}
                    <span style={{ position: "absolute", top: 12, left: 12, background: "rgba(255,255,255,0.9)", borderRadius: 20, padding: "4px 12px", fontSize: 11, color: MID, fontFamily: "system-ui", fontWeight: 600 }}>
                      {CATEGORIES.find((c) => c.id === p.category)?.label}
                    </span>
                    {p.rating >= 4.8 && (
                      <span style={{ position: "absolute", top: 12, right: 12, background: "#FEF3C7", borderRadius: 20, padding: "4px 10px", fontSize: 11, color: "#92400E", fontFamily: "system-ui", fontWeight: 600 }}>
                        ★ Top
                      </span>
                    )}
                  </div>
                  <div style={{ padding: "1.2rem 1.3rem 1.4rem" }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: DARK, marginBottom: 5, lineHeight: 1.25 }}>{p.name}</h3>
                    <p style={{ color: MID, fontSize: 13, marginBottom: 10, fontFamily: "system-ui", lineHeight: 1.5 }}>{p.desc}</p>
                    <div style={{ marginBottom: 14 }}>
                      <Stars rating={p.rating} />
                      <span style={{ fontSize: 11, color: "#B5ACA6", fontFamily: "system-ui", marginLeft: 2 }}>({p.reviews} avis)</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <span style={{ fontWeight: 700, fontSize: 17, color: A }}>{fmt(p.price)}</span>
                      </div>
                      {inCart ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 6, background: AL, borderRadius: 32, padding: "4px 6px 4px 10px" }}>
                          <span style={{ fontSize: 13, color: A, fontFamily: "system-ui", fontWeight: 600 }}>{inCart.qty} ×</span>
                          <button onClick={() => updateQty(inCart.id, 1)} className="btn-add" style={{ width: 28, height: 28, borderRadius: "50%", background: A, color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Plus size={13} />
                          </button>
                        </div>
                      ) : (
                        <button onClick={() => addToCart(p)} className="btn-add" style={{ background: A, color: "white", borderRadius: 32, padding: "9px 18px", fontSize: 13, fontFamily: "system-ui", display: "flex", alignItems: "center", gap: 6 }}>
                          <Plus size={14} /> Ajouter
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Floating cart button */}
      {cartCount > 0 && !cartOpen && (
        <button onClick={() => setCartOpen(true)} style={{ position: "fixed", bottom: 28, right: 28, background: A, color: "white", border: "none", borderRadius: 40, padding: "14px 24px", fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 8px 28px rgba(184,87,51,0.45)", fontFamily: "system-ui", fontWeight: 600, zIndex: 80, animation: "slideIn 0.3s ease" }}>
          <ShoppingCart size={18} />
          {cartCount} article{cartCount > 1 ? "s" : ""} — {fmt(total)}
          <ChevronRight size={16} />
        </button>
      )}

      {/* Cart Sidebar */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200 }}>
          <div onClick={() => setCartOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(20,14,10,0.55)", backdropFilter: "blur(2px)" }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 430, background: CARD, display: "flex", flexDirection: "column", animation: "slideIn 0.25s ease" }}>
            <div style={{ padding: "1.5rem 1.8rem", borderBottom: `1px solid ${LINE}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 700, color: DARK }}>Mon Panier</h2>
                <p style={{ fontSize: 13, color: MID, fontFamily: "system-ui" }}>{cartCount} article{cartCount > 1 ? "s" : ""}</p>
              </div>
              <button onClick={() => setCartOpen(false)} style={{ background: "#F5F0EB", border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <X size={18} color={MID} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.8rem" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "4rem 0", color: MID }}>
                  <ShoppingCart size={48} style={{ opacity: 0.25, marginBottom: 16 }} />
                  <p style={{ fontFamily: "system-ui", fontSize: 15 }}>Votre panier est vide</p>
                  <button onClick={() => setCartOpen(false)} style={{ marginTop: 16, background: AL, border: "none", color: A, padding: "10px 22px", borderRadius: 32, cursor: "pointer", fontSize: 14, fontFamily: "system-ui", fontWeight: 600 }}>
                    Continuer mes achats
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} style={{ display: "flex", gap: 14, padding: "1.1rem 0", borderBottom: `1px solid ${LINE}` }}>
                    <div style={{ width: 68, height: 68, borderRadius: 12, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, flexShrink: 0 }}>{item.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 700, fontSize: 15, color: DARK, marginBottom: 3, lineHeight: 1.3 }}>{item.name}</p>
                      <p style={{ color: A, fontWeight: 700, fontSize: 14, fontFamily: "system-ui", marginBottom: 8 }}>{fmt(item.price)}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${LINE}`, background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Minus size={12} color={MID} />
                        </button>
                        <span style={{ fontSize: 14, fontWeight: 700, color: DARK, minWidth: 20, textAlign: "center", fontFamily: "system-ui" }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${LINE}`, background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Plus size={12} color={MID} />
                        </button>
                        <span style={{ fontSize: 13, color: "#B5ACA6", fontFamily: "system-ui", marginLeft: 4 }}>= {fmt(item.price * item.qty)}</span>
                        <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: "auto", background: "#FEF2F2", border: "none", borderRadius: "50%", width: 28, height: 28, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Trash2 size={13} color="#DC2626" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: "1.5rem 1.8rem", borderTop: `1px solid ${LINE}` }}>
                <div style={{ background: "#FBF6F1", borderRadius: 12, padding: "1rem 1.2rem", marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontFamily: "system-ui", fontSize: 13, color: MID }}>
                    <span>Sous-total ({cartCount} art.)</span>
                    <span>{fmt(total)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "system-ui", fontSize: 13, color: MID }}>
                    <span>Livraison</span>
                    <span style={{ color: "#16A34A" }}>Gratuite</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${LINE}`, paddingTop: 10, marginTop: 10 }}>
                    <span style={{ fontWeight: 700, fontSize: 16, fontFamily: "system-ui", color: DARK }}>Total</span>
                    <span style={{ fontWeight: 700, fontSize: 18, color: A }}>{fmt(total)}</span>
                  </div>
                </div>
                <button style={{ width: "100%", padding: "14px", background: A, color: "white", border: "none", borderRadius: 40, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "system-ui", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  Passer la commande <ChevronRight size={16} />
                </button>
                <button onClick={() => { setCart([]); }} style={{ width: "100%", marginTop: 8, padding: "9px", background: "none", color: "#DC2626", border: "none", fontSize: 13, cursor: "pointer", fontFamily: "system-ui" }}>
                  Vider le panier
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
