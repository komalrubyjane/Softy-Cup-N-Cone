import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, MapPin, Phone, Clock, Star, ChefHat, X, CheckCircle, ArrowRight, Menu as MenuIcon, LogOut, Edit2 } from 'lucide-react';

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const INITIAL_MENU = [
  { id: 1, category: 'Ice Creams', name: 'Vanilla Swirl', price: 40, description: 'Classic creamy vanilla soft serve.', image: '/img/prod1.jpg', bestseller: true },
  { id: 2, category: 'Ice Creams', name: 'Choco Dip', price: 50, description: 'Vanilla softy dipped in rich chocolate.', image: '/img/m1.jpg', bestseller: false },
  { id: 3, category: 'Ice Creams', name: 'Strawberry Dream', price: 50, description: 'Fruity soft serve made with real strawberries.', image: '/img/prod1.jpg', bestseller: false },
  { id: 4, category: 'Ice Creams', name: 'Mint Choco Chip', price: 60, description: 'Cool mint ice cream with dark chocolate chips.', image: '/img/m1.jpg', bestseller: true },
  { id: 5, category: 'Sundaes', name: 'Brownie Fudge', price: 120, description: 'Warm brownie chunks with vanilla ice cream & hot fudge.', image: '/img/m2.jpg', bestseller: true },
  { id: 6, category: 'Sundaes', name: 'Strawberry Delight', price: 100, description: 'Fresh strawberries with whipped cream.', image: '/img/m3.jpg', bestseller: false },
  { id: 7, category: 'Sundaes', name: 'Caramel Crunch', price: 110, description: 'Vanilla scoop topped with caramel and nuts.', image: '/img/m2.jpg', bestseller: false },
  { id: 8, category: 'Shakes', name: 'Oreo Blast', price: 90, description: 'Thick shake loaded with Oreo cookies.', image: '/img/prod2.jpg', bestseller: true },
  { id: 9, category: 'Shakes', name: 'Mango Mania', price: 80, description: 'Real alphonso mango pulp blended with milk.', image: '/img/m4.jpg', bestseller: false },
  { id: 10, category: 'Shakes', name: 'Vanilla Malt', price: 80, description: 'Classic thick vanilla malted milk.', image: '/img/prod2.jpg', bestseller: false },
  { id: 11, category: 'Desserts', name: 'Waffle Stick', price: 70, description: 'Crispy waffle stick with maple syrup.', image: '/img/m5.jpg', bestseller: false },
  { id: 12, category: 'Desserts', name: 'Choco Lava Cake', price: 110, description: 'Molten chocolate center with a scoop of ice cream.', image: '/img/prod3.jpg', bestseller: true },
];

const ADMIN_CREDENTIALS = { username: 'admin', password: 'softy123' };
const STORES = [
  { area: 'Sainikpuri', address: 'Main Road, Sainikpuri, Secunderabad', hours: 'Mon – Sun\n10:00 AM – 11:00 PM', phone: '+91 98765 43210' },
  { area: 'Malkajgiri', address: 'Near Bus Stop, Malkajgiri, Hyderabad', hours: 'Mon – Sun\n10:00 AM – 10:30 PM', phone: '+91 98765 43211' },
  { area: 'Uppal', address: 'Uppal X Roads, Hyderabad', hours: 'Mon – Sun\n11:00 AM – 11:00 PM', phone: '+91 98765 43212' },
  { area: 'Nacharam', address: 'Nacharam Main Road, Hyderabad', hours: 'Mon – Sat\n10:00 AM – 10:00 PM', phone: '+91 98765 43213' },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [selectedCat, setSelectedCat] = useState('All');
  const [editingItem, setEditingItem] = useState(null);
  const [addedId, setAddedId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Hard refresh layout reset to fix user 404 cache discrepancies
    setMenuItems(INITIAL_MENU);
    localStorage.setItem('softy_menu', JSON.stringify(INITIAL_MENU));

    const c = localStorage.getItem('softy_cart');
    if (c) setCart(JSON.parse(c));
    const o = localStorage.getItem('softy_orders');
    if (o) setOrders(JSON.parse(o));
  }, []);

  useEffect(() => { localStorage.setItem('softy_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('softy_menu', JSON.stringify(menuItems)); }, [menuItems]);
  useEffect(() => { localStorage.setItem('softy_orders', JSON.stringify(orders)); }, [orders]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    setTimeout(() => {
      document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
    }, 100);

    return () => observer.disconnect();
  }, [page, selectedCat]);

  const addToCart = (item) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === item.id);
      return ex ? prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...item, qty: 1 }];
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1000);
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, d) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i));
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginForm.username === ADMIN_CREDENTIALS.username && loginForm.password === ADMIN_CREDENTIALS.password) {
      setIsAdmin(true); setShowLogin(false); setPage('admin');
    } else alert('Invalid credentials');
  };

  const placeOrder = (info, method) => {
    const order = { id: 'ORD-' + Math.floor(Math.random() * 9999), items: [...cart], total: cartTotal, status: 'Pending', date: new Date().toLocaleString(), customer: info, method };
    setOrders(prev => [order, ...prev]);
    setCart([]);
    if (method === 'whatsapp') {
      const msg = `Hi! I want to order from Softy Cup N Cone.\n\nOrder: ${order.id}\nName: ${info.name}\nAddress: ${info.address}\n\nItems:\n${order.items.map(i => `- ${i.name} x${i.qty} ₹${i.price * i.qty}`).join('\n')}\n\nTotal: ₹${cartTotal}`;
      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
    }
    alert('Order Placed!'); setPage('home');
  };

  const saveMenuItem = (item) => {
    if (item.id) setMenuItems(prev => prev.map(i => i.id === item.id ? item : i));
    else setMenuItems(prev => [...prev, { ...item, id: Date.now(), image: item.image || 'https://via.placeholder.com/500' }]);
    setEditingItem(null);
  };
  const deleteMenuItem = (id) => { if (window.confirm('Delete?')) setMenuItems(prev => prev.filter(i => i.id !== id)); };
  const updateOrderStatus = (id, status) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  const cats = ['All', ...new Set(menuItems.map(i => i.category))];

  const navLinks = ['home', 'menu', 'gallery', 'about'];

  const galleryImgs = [
    '/img/g1.jpg', '/img/g2.jpg', '/img/g3.jpg',
    '/img/g4.jpg', '/img/g5.jpg', '/img/g6.jpg',
    '/img/g7.jpg', '/img/g8.jpg', '/img/g9.jpg',
  ];

  return (
    <div className="app-root">

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => setPage('home')}>
            <span className="nav-logo-icon">🍦</span>
            <span className="nav-logo-text">Softy Cup N Cone</span>
          </div>
          <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            {navLinks.map(l => (
              <button key={l} className={`nav-link ${page === l ? 'active' : ''}`} onClick={() => { setPage(l); setMobileOpen(false); }}>{l}</button>
            ))}
            {isAdmin
              ? <button className="nav-link admin-link" onClick={() => { setPage('admin'); setMobileOpen(false); }}>Admin</button>
              : <button className="nav-link admin-link-sm" onClick={() => { setShowLogin(true); setMobileOpen(false); }}>Admin</button>
            }
          </div>
          <div className="nav-actions">
            <button className="nav-cart" onClick={() => setPage('cart')}>
              <ShoppingCart size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button className="nav-order-btn pulse-hover" onClick={() => setPage('menu')}>Order Now</button>
            <button className="nav-hamburger" onClick={() => setMobileOpen(v => !v)}><MenuIcon size={24} /></button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      {page === 'home' && (
        <>
          <section className="hero">
            <div className="hero-marquee">
              {'HOMEMADE ICE CREAMS CREATED WITH LOVE & FUN! • '.repeat(10)}
            </div>
            {/* Confetti Background */}
            <div className="confetti" style={{ width: '12px', height: '12px', top: '15%', left: '42%' }}></div>
            <div className="confetti" style={{ width: '24px', height: '10px', top: '35%', left: '38%', transform: 'rotate(25deg)' }}></div>
            <div className="confetti" style={{ width: '18px', height: '8px', top: '55%', left: '36%', transform: 'rotate(-45deg)' }}></div>
            <div className="confetti" style={{ width: '14px', height: '14px', top: '80%', left: '40%' }}></div>

            <div className="confetti" style={{ width: '10px', height: '10px', top: '12%', right: '35%' }}></div>
            <div className="confetti" style={{ width: '20px', height: '8px', top: '25%', right: '25%', transform: 'rotate(-20deg)' }}></div>
            <div className="confetti" style={{ width: '12px', height: '12px', top: '45%', right: '28%' }}></div>
            <div className="confetti" style={{ width: '18px', height: '10px', top: '65%', right: '22%', transform: 'rotate(50deg)' }}></div>
            <div className="confetti" style={{ width: '14px', height: '14px', top: '85%', right: '30%' }}></div>

            {/* Left */}
            <div className="hero-left">
              <h1 className="hero-title anim-slide-left delay-100">
                <span>Homemade</span><br />
                <span>Ice Creams</span><br />
                <span>Created With</span><br />
                <span className="hero-title-accent">Love &amp; Fun!</span>
              </h1>
              <div className="hero-btns anim-slide-left delay-200">
                <button className="btn-pink pulse-hover" style={{ background: '#D81B60', boxShadow: '0 4px 16px rgba(216,27,96,0.2)' }} onClick={() => setPage('menu')}>Products →</button>
                <button className="btn-white pulse-hover" onClick={() => setPage('about')}>How it's made? →</button>
              </div>
              <div className="anim-slide-left delay-300 bio-eco-box">
                <div className="bio-eco-bg-text">BIO<br />ECO</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <p className="bio-eco-text">For the preparation, we only use products of natural origin that don't contain any preservatives &amp; come from local sellers.</p>
                  <button className="bio-eco-arrow" onClick={() => setPage('about')}><ArrowRight size={14} /></button>
                </div>
              </div>
            </div>

            {/* Center */}
            <div className="hero-center">
              <div className="hero-circle"></div>
              <div className="anim-pop delay-400" style={{ zIndex: 3, position: 'relative' }}>
                <img className="hero-cone wiggle-anim" src="/img/hero-cone.png" alt="Stacked Ice Cream Cone" style={{ width: 'auto', height: '520px', objectFit: 'contain', filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.2))' }} />
              </div>
            </div>

            {/* Right */}
            <div className="hero-right anim-slide-right delay-200">
              <div className="hero-stat">
                <div className="hero-stat-num">16</div>
                <div className="hero-stat-label">Stationary<br />cafes</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-num">23</div>
                <div className="hero-stat-label">Foodtrucks</div>
              </div>
              <div className="hero-bubble-wrapper tasty-bounce">
                <div className="hero-bubble">
                  SOOOOOOO<br />TASTY!
                </div>
                <img className="hero-girl" src="/img/girl.png" alt="girl eating icecream" />
              </div>
            </div>
          </section>

          <section className="products-section reveal-up">
            <div className="section-tag">100% NATURAL</div>
            <h2 className="section-title">PRODUCTS</h2>
            <div className="products-grid">
              <div className="product-card pink-card reveal-up delay-100">
                <div className="product-img-wrap">
                  <img src="/img/prod1.jpg" alt="Ice Creams" />
                </div>
                <h3 className="product-card-title">ICE CREAMS</h3>
                <div className="product-card-dots">• • •</div>
                <p className="product-card-desc">Nam venenatis mauris velit, sit amet mollis tortor luctus at. Sed semper feugiat erat, sed venenatis tellus. Integer a ex in odio.</p>
                <div className="product-card-btn pulse-hover" onClick={() => { setSelectedCat('Ice Creams'); setPage('menu'); }}>→</div>
              </div>
              <div className="product-card cream-card reveal-up delay-200">
                <div className="product-img-wrap">
                  <img src="/img/prod2.jpg" alt="Shakes" />
                </div>
                <h3 className="product-card-title">ICE COFFEE</h3>
                <div className="product-card-dots">• • •</div>
                <p className="product-card-desc">Aenean vel vestibulum diam. Pellentesque egestas convallis auctor. Duis congue lacus sit amet magna aliquam.</p>
                <div className="product-card-btn pulse-hover" onClick={() => { setSelectedCat('Shakes'); setPage('menu'); }}>→</div>
              </div>
              <div className="product-card green-card reveal-up delay-300">
                <div className="product-img-wrap">
                  <img src="/img/prod3.jpg" alt="Desserts" />
                </div>
                <h3 className="product-card-title">MILK SHAKES</h3>
                <div className="product-card-dots">• • •</div>
                <p className="product-card-desc">Pellentesque eget eros neque. In in venenatis massa, et est. Mauris augue eros, euismod sed sapien ac, maximus cursus lacus.</p>
                <div className="product-card-btn pulse-hover" onClick={() => { setSelectedCat('Desserts'); setPage('menu'); }}>→</div>
              </div>
            </div>
          </section>

          {/* ── INTERACTIVE MENU SECTION ── */}
          <section id="menu-section" className="menu-section reveal-up" style={{ backgroundColor: '#FFF4F8', padding: '6rem 4rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <div className="section-tag" style={{ color: '#D81B60' }}>FRESH &amp; DELICIOUS</div>
              <h2 className="section-title" style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>OUR <span style={{ color: '#D81B60' }}>MENU</span></h2>
            </div>

            <div className="cat-tabs">
              {cats.map(c => (
                <button key={c} className={`cat-tab ${selectedCat === c ? 'active' : ''}`} onClick={() => setSelectedCat(c)}>{c}</button>
              ))}
            </div>

            <div className="menu-grid" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              {menuItems.filter(i => selectedCat === 'All' || i.category === selectedCat).map(item => (
                <div key={item.id} className="menu-card">
                  <div className="menu-card-img-wrap">
                    <img src={item.image} alt={item.name} />
                    {item.bestseller && <span className="bestseller-badge">⭐ Best</span>}
                  </div>
                  <div className="menu-card-body">
                    <div className="menu-card-row">
                      <h3 className="menu-card-name" style={{ fontSize: '1.2rem' }}>{item.name}</h3>
                      <span className="menu-card-price" style={{ fontSize: '1rem' }}>₹{item.price}</span>
                    </div>
                    <p className="menu-card-desc" style={{ fontSize: '0.9rem' }}>{item.description}</p>
                    <button className={`menu-add-btn pulse-hover ${addedId === item.id ? 'added' : ''}`} onClick={() => addToCart(item)}>
                      {addedId === item.id ? <><CheckCircle size={16} /> Added!</> : <><Plus size={16} /> Add to Cart</>}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── GALLERY ── */}
          <section className="gallery-section reveal-up">
            <div className="gallery-masonry">
              {galleryImgs.map((src, i) => {
                let style = {};
                // Interlocking CSS Grid 6x3
                if (i === 0) style = { gridColumn: '1/3', gridRow: '1/2' };
                if (i === 1) style = { gridColumn: '3/4', gridRow: '1/3' };
                if (i === 2) style = { gridColumn: '4/6', gridRow: '1/3' };
                if (i === 3) style = { gridColumn: '6/7', gridRow: '1/2' };
                if (i === 4) style = { gridColumn: '1/2', gridRow: '2/4' };
                if (i === 5) style = { gridColumn: '2/3', gridRow: '2/3' };
                if (i === 6) style = { gridColumn: '3/5', gridRow: '3/4' };
                if (i === 7) style = { gridColumn: '5/7', gridRow: '3/4' };
                if (i === 8) style = { gridColumn: '2/3', gridRow: '3/4' };
                if (i > 8) style = { display: 'none' };
                return <div key={i} className="gallery-item" style={style}><img src={src} alt="" /></div>;
              })}
            </div>
          </section>

          {/* ── REVIEW ── */}
          <section className="review-min reveal-up">
            <img className="review-avatar-cir" src="/img/reviewer.jpg" alt="reviewer" />
            <p className="review-text-min">The best ice cream in Chicago! Fresh, exploding with taste, melting in your mouth!</p>
            <div className="review-author">Jessica, <span>Chicago</span></div>
          </section>

          {/* ── ABOUT US ── */}
          <section id="about" className="about-section reveal-up" style={{ padding: '6rem 4rem', background: '#FFF4F8' }}>
            <div className="made-inner">
              <div className="made-image-wrap" style={{ width: '100%', height: '520px', borderRadius: '32px', overflow: 'hidden', boxShadow: '0 24px 48px rgba(0,0,0,0.1)' }}>
                <img src="/img/about.jpg" alt="About Us" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="made-right">
                <div className="section-tag" style={{ color: '#D81B60' }}>OUR STORY</div>
                <h2 className="section-title" style={{ fontSize: '3.5rem', marginBottom: '2rem', textAlign: 'left' }}>WHO WE ARE</h2>
                <p style={{ color: 'var(--gray)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  Started in 2012 as a small family-owned ice cream truck in Chicago, our dream was always to deliver happiness in a cone. Today, we're proud to be a community staple known for our 100% natural ingredients, farm-fresh dairy, and critically acclaimed innovative flavors.
                </p>
                <p style={{ color: 'var(--gray)', fontSize: '1.05rem', lineHeight: 1.8 }}>
                  Every single scoop is crafted with immense love, dedication, and an uncompromising commitment to quality. Whether you're craving a classic vanilla soft serve or a decadent chocolate fudge sundae, come taste the difference of homemade perfection today.
                </p>
              </div>
            </div>
          </section>

          {/* ── FOOTER ── */}
          <footer className="footer reveal-up">
            <div className="footer-marquee-container">
              <div className="footer-marquee">
                {'HOMEMADE ICE CREAMS CREATED WITH LOVE & FUN! • '.repeat(10)}
              </div>
            </div>
            <div className="footer-inner">
              <div className="footer-brand">
                <div className="footer-logo">🍦 Softy Cup N Cone</div>
                <p className="footer-tagline">Bringing smiles, one scoop at a time. Sainikpuri, Hyderabad.</p>
                <div className="footer-social">
                  <a href="#" className="social-btn"><InstagramIcon /></a>
                  <a href="#" className="social-btn"><FacebookIcon /></a>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="social-btn wa-btn"><WhatsAppIcon /></a>
                </div>
              </div>
              <div className="footer-links-col">
                <h4>Pages</h4>
                {navLinks.map(l => <button key={l} onClick={() => setPage(l)} className="footer-link">{l}</button>)}
              </div>
              <div className="footer-links-col">
                <h4>Contact</h4>
                <p>+91 98765 43210</p>
                <p>Sainikpuri, Secunderabad</p>
                <p>10:00 AM – 11:00 PM</p>
                <p>Open All Days</p>
              </div>
            </div>
            <div className="footer-copy">© 2024 Softy Cup N Cone. All rights reserved.</div>
          </footer>
        </>
      )}

      {/* ── MENU PAGE ── */}
      {page === 'menu' && (
        <div className="inner-page">
          <div className="inner-page-header">
            <div className="section-tag">Fresh & Delicious</div>
            <h2 className="section-title">Our <span className="pink-text">Menu</span></h2>
          </div>
          <div className="cat-tabs">
            {cats.map(c => (
              <button key={c} className={`cat-tab ${selectedCat === c ? 'active' : ''}`} onClick={() => setSelectedCat(c)}>{c}</button>
            ))}
          </div>
          <div className="menu-grid">
            {menuItems.filter(i => selectedCat === 'All' || i.category === selectedCat).map(item => (
              <div key={item.id} className="menu-card">
                <div className="menu-card-img-wrap">
                  <img src={item.image} alt={item.name} />
                  {item.bestseller && <span className="bestseller-badge">⭐ Best</span>}
                </div>
                <div className="menu-card-body">
                  <div className="menu-card-row">
                    <h3 className="menu-card-name">{item.name}</h3>
                    <span className="menu-card-price">₹{item.price}</span>
                  </div>
                  <p className="menu-card-desc">{item.description}</p>
                  <button className={`menu-add-btn pulse-hover ${addedId === item.id ? 'added' : ''}`} onClick={() => addToCart(item)}>
                    {addedId === item.id ? <><CheckCircle size={16} /> Added!</> : <><Plus size={16} /> Add to Cart</>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CART PAGE ── */}
      {page === 'cart' && (
        <div className="inner-page">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '2rem' }}>Your Sweet Basket 🧺</h2>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <p>Your cart is empty</p>
              <button className="btn-pink" onClick={() => setPage('menu')}>Browse Menu</button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <span className="cart-item-price">₹{item.price * item.qty}</span>
                    </div>
                    <div className="qty-ctrl">
                      <button onClick={() => updateQty(item.id, -1)}><Minus size={14} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)}><Plus size={14} /></button>
                    </div>
                    <button className="cart-remove" onClick={() => removeFromCart(item.id)}><Trash2 size={18} /></button>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <h3>Order Summary</h3>
                {cart.map(i => (
                  <div key={i.id} className="summary-row"><span>{i.name} ×{i.qty}</span><span>₹{i.price * i.qty}</span></div>
                ))}
                <div className="summary-divider"></div>
                <div className="summary-total"><span>Total</span><span className="pink-text">₹{cartTotal}</span></div>

                <form className="checkout-form" onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.target);
                  const info = { name: f.get('cust_name'), phone: f.get('cust_phone'), address: f.get('cust_address') };
                  const btn = e.nativeEvent.submitter?.dataset?.method || 'website';
                  placeOrder(info, btn);
                }}>
                  <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.75rem', color: '#333' }}>Delivery Details</h4>
                  <label className="checkout-label">
                    <span>Full Name *</span>
                    <input type="text" name="cust_name" placeholder="Enter your name" required />
                  </label>
                  <label className="checkout-label">
                    <span>Mobile Number *</span>
                    <input type="tel" name="cust_phone" placeholder="10-digit mobile number" pattern="[0-9]{10}" maxLength="10" required />
                  </label>
                  <label className="checkout-label">
                    <span>Delivery Address *</span>
                    <textarea name="cust_address" placeholder="Enter delivery address" rows="2" required></textarea>
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                    <button type="submit" data-method="whatsapp" className="btn-pink w-full pulse-hover" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                      <WhatsAppIcon /> Order via WhatsApp
                    </button>
                    <button type="submit" data-method="website" className="btn-outline-pink w-full pulse-hover">
                      Checkout on Website
                    </button>
                  </div>
                </form>
                <p className="summary-note">Cash on Delivery available</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── GALLERY PAGE ── */}
      {page === 'gallery' && (
        <div className="inner-page">
          <div className="inner-page-header">
            <div className="section-tag">Visual Treats</div>
            <h2 className="section-title">Sweet <span className="pink-text">Moments</span></h2>
          </div>
          <div className="gallery-grid full-gallery">
            {galleryImgs.map((src, i) => (
              <div key={i} className={`gallery-item ${i === 0 || i === 4 ? 'gallery-tall' : ''}`}>
                <img src={src} alt="" />
                <div className="gallery-overlay"><InstagramIcon /></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ABOUT PAGE ── */}
      {page === 'about' && (
        <div className="inner-page">
          <div className="about-hero">
            <div className="about-content">
              <div className="section-tag">Our Story</div>
              <h2 className="section-title">About <span className="pink-text">Softy Cup N Cone</span></h2>
              <p className="made-text">Serving fresh and delicious ice creams and desserts since 2020. Located in the heart of Sainikpuri, Hyderabad, we believe in bringing smiles to our customers one scoop at a time.</p>
              <div className="about-cards">
                <div className="about-card"><MapPin className="about-icon" /><h4>Location</h4><p>Sainikpuri, Secunderabad, Hyderabad</p></div>
                <div className="about-card"><Phone className="about-icon" /><h4>Phone</h4><p>+91 98765 43210</p></div>
                <div className="about-card"><Clock className="about-icon" /><h4>Hours</h4><p>10 AM – 11 PM · All Days</p></div>
              </div>
            </div>
            <div className="about-img-wrap">
              <img src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80" alt="shop" />
            </div>
          </div>
          <div className="map-wrap">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.301826254045!2d78.5432!3d17.4891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b0000000000%3A0x0!2zMTfCsDI5JzIwLjgiTiA3OMKwMzInMzUuNSJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="map"></iframe>
          </div>
        </div>
      )}

      {/* ── ADMIN PAGE ── */}
      {page === 'admin' && (
        <div className="inner-page">
          {!isAdmin ? (
            <div className="empty-cart">
              <p className="pink-text" style={{ fontWeight: 700, fontSize: '1.25rem' }}>Access Denied</p>
              <button className="btn-pink" onClick={() => setShowLogin(true)}>Admin Login</button>
            </div>
          ) : (
            <>
              <div className="admin-header">
                <h2 className="section-title">Admin Dashboard</h2>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <button className="btn-pink" onClick={() => setEditingItem({})}><Plus size={18} /> Add Item</button>
                  <button className="logout-btn" onClick={() => { setIsAdmin(false); setPage('home'); }}><LogOut size={18} /> Logout</button>
                </div>
              </div>
              <div className="admin-section">
                <h3>Incoming Orders</h3>
                <div className="orders-table-wrap">
                  <table className="orders-table">
                    <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
                    <tbody>
                      {orders.length === 0 && <tr><td colSpan="6" style={{ textAlign: 'center', color: '#aaa', padding: '1.5rem' }}>No orders yet</td></tr>}
                      {orders.map(o => (
                        <tr key={o.id}>
                          <td className="mono">{o.id}</td>
                          <td><div style={{ fontWeight: 600 }}>{o.customer?.name}</div><div style={{ fontSize: '0.75rem', color: '#888' }}>{o.customer?.phone}</div></td>
                          <td style={{ fontSize: '0.8rem' }}>{o.items.map(i => <div key={i.id}>{i.name} ×{i.qty}</div>)}</td>
                          <td style={{ fontWeight: 700 }}>₹{o.total}</td>
                          <td><span className={`status-badge ${o.status.toLowerCase()}`}>{o.status}</span></td>
                          <td><select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)} className="status-select"><option>Pending</option><option>Preparing</option><option>Delivered</option></select></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="admin-section">
                <h3>Menu Management</h3>
                <div className="admin-menu-grid">
                  {menuItems.map(item => (
                    <div key={item.id} className="admin-menu-item">
                      <img src={item.image} alt={item.name} />
                      <div className="admin-menu-info">
                        <strong>{item.name}</strong>
                        <span>₹{item.price} · {item.category}</span>
                      </div>
                      <div className="admin-menu-actions">
                        <button onClick={() => setEditingItem(item)}><Edit2 size={16} /></button>
                        <button onClick={() => deleteMenuItem(item.id)}><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ── FLOATING WA ── */}
      <a href="https://wa.me/919876543210?text=Hi, I want to order from Softy Cup N Cone" target="_blank" rel="noopener noreferrer" className="wa-float">
        <WhatsAppIcon />
      </a>

      {/* ── LOGIN MODAL ── */}
      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Admin Login</h3><button onClick={() => setShowLogin(false)}><X /></button></div>
            <form onSubmit={handleLogin} className="modal-form">
              <label>Username<input type="text" value={loginForm.username} onChange={e => setLoginForm({ ...loginForm, username: e.target.value })} /></label>
              <label>Password<input type="password" value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} /></label>
              <button type="submit" className="btn-pink w-full">Login</button>
            </form>
          </div>
        </div>
      )}

      {/* ── EDIT/ADD MODAL ── */}
      {editingItem && (
        <div className="modal-overlay" onClick={() => setEditingItem(null)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>{editingItem.id ? 'Edit Item' : 'Add New Item'}</h3><button onClick={() => setEditingItem(null)}><X /></button></div>
            <form className="modal-form" onSubmit={e => {
              e.preventDefault();
              const f = new FormData(e.target);
              saveMenuItem({ ...editingItem, name: f.get('name'), price: Number(f.get('price')), category: f.get('category'), description: f.get('description'), image: f.get('image') || editingItem.image, bestseller: f.get('bestseller') === 'on' });
            }}>
              <label>Name<input name="name" defaultValue={editingItem.name} required /></label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <label>Price (₹)<input name="price" type="number" defaultValue={editingItem.price} required /></label>
                <label>Category<select name="category" defaultValue={editingItem.category || 'Ice Creams'}><option>Ice Creams</option><option>Sundaes</option><option>Shakes</option><option>Desserts</option></select></label>
              </div>
              <label>Image URL<input name="image" defaultValue={editingItem.image} placeholder="https://..." /></label>
              <label>Description<textarea name="description" defaultValue={editingItem.description} rows="3"></textarea></label>
              <label className="checkbox-label"><input name="bestseller" type="checkbox" defaultChecked={editingItem.bestseller} /> Mark as Bestseller</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <button type="button" className="btn-outline-pink" onClick={() => setEditingItem(null)}>Cancel</button>
                <button type="submit" className="btn-pink">Save Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
