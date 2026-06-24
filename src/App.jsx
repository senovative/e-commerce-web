import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BadgeCheck, Banknote, Box, Check, ChevronDown,
  Clock3, CreditCard, Edit3, Eye, Heart, Home, ImagePlus, LayoutDashboard,
  MapPin, Menu, Minus, Package, PackageCheck, Plus, Search, ShieldCheck,
  ShoppingBag, ShoppingCart, Sparkles, Star, Store, Trash2, Truck, Upload,
  WalletCards, X
} from 'lucide-react';

const seedProducts = [
  {
    id: 'WS-001', name: 'Seno Runner Classic', category: 'Sepatu', price: 329000,
    description: 'Sneakers harian dengan bantalan empuk, upper breathable, dan sol karet antiselip. Ringan dipakai dari pagi sampai malam.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85',
    variantLabel: 'Ukuran', variants: [{name:'39',stock:4},{name:'40',stock:8},{name:'41',stock:6},{name:'42',stock:3},{name:'43',stock:2}], featured: true
  },
  {
    id: 'WS-002', name: 'Pashmina Embun', category: 'Hijab', price: 79000,
    description: 'Pashmina ceruty premium yang jatuh, ringan, dan mudah dibentuk. Nyaman untuk aktivitas panjang tanpa terasa gerah.',
    image: '/products/pashmina-embun.jpg',
    variantLabel: 'Warna', variants: [{name:'Sage',stock:12},{name:'Mocca',stock:9},{name:'Dusty Pink',stock:7},{name:'Hitam',stock:15}], featured: true
  },
  {
    id: 'WS-003', name: 'Kopi Lereng Seno', category: 'Kuliner', price: 68000,
    description: 'Biji kopi arabika medium roast dari lereng Jawa. Karakter cokelat, gula aren, dan sedikit citrus dalam tiap seduhan.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=85',
    variantLabel: 'Gilingan', variants: [{name:'Biji Utuh',stock:10},{name:'Halus',stock:6},{name:'Medium',stock:8}], featured: true
  },
  {
    id: 'WS-004', name: 'Tote Kanvas Rona', category: 'Aksesori', price: 129000,
    description: 'Tas kanvas tebal dengan kompartemen laptop 14 inci dan saku kecil. Teman praktis untuk kuliah, kerja, atau akhir pekan.',
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=85',
    variantLabel: 'Warna', variants: [{name:'Natural',stock:11},{name:'Olive',stock:5},{name:'Navy',stock:7}], featured: false
  },
  {
    id: 'WS-005', name: 'Kemeja Linen Teduh', category: 'Pakaian', price: 219000,
    description: 'Kemeja linen katun berpotongan rileks. Teksturnya lembut, sejuk, dan mudah dipadankan untuk tampilan kasual rapi.',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=85',
    variantLabel: 'Ukuran', variants: [{name:'S',stock:4},{name:'M',stock:9},{name:'L',stock:8},{name:'XL',stock:5}], featured: false
  },
  {
    id: 'WS-006', name: 'Lilin Aroma Senja', category: 'Rumah', price: 89000,
    description: 'Lilin kedelai tuang tangan dengan aroma yang lembut dan waktu bakar hingga 30 jam. Membuat ruang terasa lebih tenang.',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=85',
    variantLabel: 'Aroma', variants: [{name:'Vanilla Wood',stock:8},{name:'Sea Salt',stock:6},{name:'Jasmine Tea',stock:9}], featured: false
  }
];

const seedOrders = [
  {
    id:'WSO-2406171', createdAt:'2026-06-17T09:24:00.000Z',
    customer:{name:'Nadia Putri',phone:'0812-3456-7890',address:'Jl. Cendana No. 18',city:'Jakarta Selatan',postal:'12140'},
    items:[{key:'WS-002-Mocca',productId:'WS-002',name:'Pashmina Embun',image:seedProducts[1].image,price:79000,variant:'Mocca',variantLabel:'Warna',qty:2}],
    shipping:'J&T EZ',cost:16000,total:174000,payment:'Transfer Bank BCA',proofName:'bukti-transfer-nadia.jpg',status:'Dikirim',tracking:'JP0123456789'
  },
  {
    id:'WSO-2406198', createdAt:'2026-06-19T14:10:00.000Z',
    customer:{name:'Raka Mahendra',phone:'0857-8899-1122',address:'Jl. Melati Raya No. 7',city:'Tangerang',postal:'15143'},
    items:[{key:'WS-001-42',productId:'WS-001',name:'Seno Runner Classic',image:seedProducts[0].image,price:329000,variant:'42',variantLabel:'Ukuran',qty:1},{key:'WS-003-Medium',productId:'WS-003',name:'Kopi Lereng Seno',image:seedProducts[2].image,price:68000,variant:'Medium',variantLabel:'Gilingan',qty:1}],
    shipping:'JNE REG',cost:18000,total:415000,payment:'Transfer Bank BCA',proofName:'transfer-bca-raka.png',status:'Menunggu Verifikasi',tracking:'Belum tersedia'
  }
];

const rupiah = value => new Intl.NumberFormat('id-ID', { style:'currency', currency:'IDR', maximumFractionDigits:0 }).format(value);
const totalStock = product => product.variants.reduce((sum, item) => sum + Number(item.stock), 0);
const uid = prefix => `${prefix}-${Date.now().toString().slice(-7)}`;

function App() {
  const [products, setProducts] = useStoredState('warung-seno-products', seedProducts);
  const [orders, setOrders] = useStoredState('warung-seno-orders', seedOrders);
  const [cart, setCart] = useStoredState('warung-seno-cart', []);
  const [view, setView] = useState('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminProduct, setAdminProduct] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const hasBrokenHijabImage = image => image?.includes('photo-1583391733956-6c78276477e2');
    setProducts(current => current.map(product =>
      product.id === 'WS-002' && hasBrokenHijabImage(product.image)
        ? {...product, image:'/products/pashmina-embun.jpg'}
        : product
    ));
    setOrders(current => current.map(order => ({
      ...order,
      items:order.items.map(item =>
        item.productId === 'WS-002' && hasBrokenHijabImage(item.image)
          ? {...item, image:'/products/pashmina-embun.jpg'}
          : item
      )
    })));
    setCart(current => current.map(item =>
      item.productId === 'WS-002' && hasBrokenHijabImage(item.image)
        ? {...item, image:'/products/pashmina-embun.jpg'}
        : item
    ));
  }, [setProducts, setOrders, setCart]);

  useEffect(() => { window.scrollTo({top:0, behavior:'smooth'}); }, [view]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2800); return () => clearTimeout(t); }, [toast]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const addToCart = (product, variant, qty = 1) => {
    const key = `${product.id}-${variant}`;
    const stock = product.variants.find(v => v.name === variant)?.stock || 0;
    setCart(current => {
      const found = current.find(item => item.key === key);
      if (found) return current.map(item => item.key === key ? {...item, qty: Math.min(item.qty + qty, stock)} : item);
      return [...current, { key, productId:product.id, name:product.name, image:product.image, price:product.price, variant, variantLabel:product.variantLabel, qty:Math.min(qty, stock) }];
    });
    setToast(`${product.name} masuk keranjang`);
  };
  const changeQty = (key, delta) => setCart(current => current.map(item => {
    if (item.key !== key) return item;
    const product = products.find(p => p.id === item.productId);
    const stock = product?.variants.find(v => v.name === item.variant)?.stock || item.qty;
    return {...item, qty:Math.max(1, Math.min(item.qty + delta, stock))};
  }));
  const removeCart = key => setCart(current => current.filter(item => item.key !== key));
  const navigate = page => { setView(page); setCartOpen(false); };

  return (
    <div className="app-shell">
      <TopBar />
      <Header view={view} navigate={navigate} cartCount={cartCount} openCart={() => setCartOpen(true)} />
      <main>
        {view === 'home' && <HomePage products={products} navigate={navigate} inspect={setSelected} addToCart={addToCart} />}
        {view === 'shop' && <ShopPage products={products} inspect={setSelected} addToCart={addToCart} />}
        {view === 'orders' && <OrdersPage orders={orders} setOrders={setOrders} />}
        {view === 'admin' && <AdminPage products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} edit={setAdminProduct} notify={setToast} />}
      </main>
      <Footer navigate={navigate} />
      {cartOpen && <CartDrawer cart={cart} products={products} close={() => setCartOpen(false)} changeQty={changeQty} remove={removeCart} checkout={() => {setCartOpen(false);setCheckoutOpen(true)}} />}
      {selected && <ProductModal product={selected} close={() => setSelected(null)} add={(variant, qty) => {addToCart(selected, variant, qty);setSelected(null);setCartOpen(true)}} />}
      {checkoutOpen && <Checkout cart={cart} setCart={setCart} setProducts={setProducts} addOrder={order => setOrders(current => [order, ...current])} close={() => setCheckoutOpen(false)} complete={() => {setCheckoutOpen(false);setView('orders');setToast('Pesanan berhasil dibuat')}} />}
      {adminProduct !== null && <ProductForm product={adminProduct || null} close={() => setAdminProduct(null)} save={product => {setProducts(current => product.isNew ? [...current, {...product, isNew:undefined}] : current.map(p => p.id === product.id ? product : p));setAdminProduct(null);setToast('Data produk berhasil disimpan')}} />}
      {toast && <div className="toast"><Check size={17}/>{toast}</div>}
    </div>
  );
}

function useStoredState(key, initial) {
  const [state, setState] = useState(() => { try { const data = localStorage.getItem(key); return data ? JSON.parse(data) : initial; } catch { return initial; } });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(state)); }, [key, state]);
  return [state, setState];
}

function TopBar() { return <div className="topbar"><span>Gratis ongkir untuk transaksi di atas Rp500.000</span><span className="topbar-side">Produk lokal pilihan · Belanja aman</span></div>; }

function Header({view, navigate, cartCount, openCart}) {
  const [mobile, setMobile] = useState(false);
  return <header className="header"><div className="nav-wrap">
    <button className="brand" onClick={() => navigate('home')}><span className="brand-mark">WS</span><span><b>Warung Seno</b><small>PILIHAN LOKAL</small></span></button>
    <nav className={mobile ? 'nav-links open' : 'nav-links'}>
      {[['home','Beranda'],['shop','Belanja'],['orders','Pesanan Saya'],['admin','Kelola Toko']].map(([id,label]) => <button key={id} className={view===id?'active':''} onClick={() => {navigate(id);setMobile(false)}}>{label}</button>)}
    </nav>
    <div className="nav-actions"><button className="icon-button menu-button" onClick={() => setMobile(!mobile)}><Menu/></button><button className="cart-button" onClick={openCart}><ShoppingBag size={19}/><span>Keranjang</span>{cartCount>0&&<b>{cartCount}</b>}</button></div>
  </div></header>;
}

function HomePage({products, navigate, inspect, addToCart}) {
  const featured = products.filter(p => p.featured).slice(0,3);
  return <>
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> KURASI PILIHAN SENO</div><h1>Hal baik,<br/><em>dibuat lebih dekat.</em></h1><p>Temukan produk lokal pilihan yang dibuat sepenuh hati. Dari kebutuhan harian sampai hadiah kecil untuk diri sendiri.</p><div className="hero-actions"><button className="primary" onClick={() => navigate('shop')}>Mulai Belanja <ArrowRight size={18}/></button><button className="text-link" onClick={() => document.getElementById('story')?.scrollIntoView({behavior:'smooth'})}>Cerita kami</button></div><div className="mini-proof"><span className="avatars"><i>S</i><i>N</i><i>O</i></span><span><b>4.9 / 5</b><small>Dari 1.200+ pelanggan senang</small></span></div></div>
    <div className="hero-visual"><div className="hero-photo"><img src={products[0]?.image} alt="Produk pilihan Warung Seno"/><span className="photo-label">PILIHAN MINGGU INI</span></div><div className="floating-card"><span className="float-icon"><BadgeCheck/></span><span><b>Produk terkurasi</b><small>Dicek satu per satu</small></span></div><div className="hero-dots">•••</div></div></section>
    <section className="benefits"><div><ShieldCheck/><span><b>Belanja aman</b><small>Pembayaran terverifikasi</small></span></div><div><PackageCheck/><span><b>Dikemas rapi</b><small>Aman sampai tujuan</small></span></div><div><Truck/><span><b>Kirim ke mana saja</b><small>JNE & J&T tersedia</small></span></div><div><Heart/><span><b>Buatan lokal</b><small>Dukung karya Indonesia</small></span></div></section>
    <section className="section products-section"><SectionHead eyebrow="PILIHAN TERBAIK" title="Yang lagi disukai" copy="Produk favorit pilihan pelanggan kami minggu ini." action={() => navigate('shop')} />
      <div className="product-grid">{featured.map(p => <ProductCard key={p.id} product={p} inspect={inspect} addToCart={addToCart}/>)}</div>
    </section>
    <section className="story" id="story"><div className="story-photo"><img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1200&q=85" alt="Toko lokal"/><span>SEJAK 2024</span></div><div className="story-copy"><div className="eyebrow">CERITA WARUNG SENO</div><h2>Bukan sekadar barang,<br/>ada cerita di belakangnya.</h2><p>Kami percaya produk yang baik datang dari proses yang baik. Warung Seno mempertemukan karya lokal berkualitas dengan orang-orang yang menghargai detail.</p><div className="story-stats"><span><b>35+</b><small>Mitra lokal</small></span><span><b>1.2k</b><small>Pesanan terkirim</small></span><span><b>18</b><small>Kota terjangkau</small></span></div><button className="outline" onClick={() => navigate('shop')}>Lihat koleksi <ArrowRight size={17}/></button></div></section>
    <section className="newsletter"><span className="newsletter-icon"><Store/></span><div><h3>Ada kabar baik dari Warung</h3><p>Dapatkan info produk baru dan penawaran spesial. Tenang, kami tidak suka spam.</p></div><form onSubmit={e=>e.preventDefault()}><input type="email" placeholder="Alamat email kamu" required/><button className="primary">Daftar</button></form></section>
  </>;
}

function SectionHead({eyebrow,title,copy,action}) { return <div className="section-head"><div><span>{eyebrow}</span><h2>{title}</h2><p>{copy}</p></div>{action&&<button className="text-link" onClick={action}>Lihat semua <ArrowRight size={16}/></button>}</div>; }

function ProductCard({product, inspect, addToCart}) {
  const [variant, setVariant] = useState(product.variants.find(v=>v.stock>0)?.name || '');
  return <article className="product-card"><button className="product-image" onClick={() => inspect(product)}><img src={product.image} alt={product.name}/><span className="category-chip">{product.category}</span><span className="quick-view"><Eye size={16}/> Lihat detail</span></button><div className="product-info"><div className="rating"><Star size={13} fill="currentColor"/> 4.9 <span>(48)</span></div><h3 onClick={() => inspect(product)}>{product.name}</h3><p>{product.description}</p><div className="product-meta"><b>{rupiah(product.price)}</b><span className={totalStock(product)<6?'low':''}>{totalStock(product)} stok</span></div><div className="card-buy"><select value={variant} onChange={e=>setVariant(e.target.value)}>{product.variants.filter(v=>v.stock>0).map(v=><option key={v.name}>{v.name}</option>)}</select><button onClick={() => addToCart(product,variant)} disabled={!variant}><ShoppingCart size={17}/></button></div></div></article>;
}

function ShopPage({products,inspect,addToCart}) {
  const [query,setQuery]=useState(''); const [category,setCategory]=useState('Semua'); const [sort,setSort]=useState('Relevan');
  const categories=['Semua',...new Set(products.map(p=>p.category))];
  const filtered=useMemo(()=>{let list=products.filter(p=>(category==='Semua'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()));if(sort==='Termurah')list.sort((a,b)=>a.price-b.price);if(sort==='Termahal')list.sort((a,b)=>b.price-a.price);return list;},[products,query,category,sort]);
  return <div className="page"><div className="page-banner"><span className="eyebrow">ETALASE WARUNG</span><h1>Temukan pilihanmu.</h1><p>Produk lokal terkurasi untuk menemani hari-harimu.</p></div><div className="catalog-toolbar"><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari produk..."/></div><div className="category-tabs">{categories.map(c=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div><select className="sort-select" value={sort} onChange={e=>setSort(e.target.value)}><option>Relevan</option><option>Termurah</option><option>Termahal</option></select></div><div className="catalog-count"><b>{filtered.length} produk</b><span>tersedia untukmu</span></div><div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p} inspect={inspect} addToCart={addToCart}/>)}</div>{!filtered.length&&<Empty icon={<Search/>} title="Produk tidak ditemukan" copy="Coba kata kunci atau kategori lain."/>}</div>;
}

function CartDrawer({cart,products,close,changeQty,remove,checkout}) {
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  return <div className="overlay" onMouseDown={close}><aside className="drawer" onMouseDown={e=>e.stopPropagation()}><div className="drawer-head"><div><span>KERANJANGMU</span><h2>{cart.length} pilihan baik</h2></div><button className="icon-button" onClick={close}><X/></button></div><div className="cart-list">{cart.map(item=><div className="cart-item" key={item.key}><img src={item.image}/><div className="cart-detail"><h4>{item.name}</h4><small>{item.variantLabel}: {item.variant}</small><b>{rupiah(item.price)}</b><div className="qty-control"><button onClick={()=>changeQty(item.key,-1)}><Minus/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.key,1)}><Plus/></button></div></div><button className="remove" onClick={()=>remove(item.key)}><Trash2/></button></div>)}{!cart.length&&<Empty icon={<ShoppingBag/>} title="Keranjang masih kosong" copy="Yuk, pilih sesuatu yang kamu suka."/>}</div>{cart.length>0&&<div className="drawer-foot"><div><span>Subtotal</span><b>{rupiah(subtotal)}</b></div><small>Ongkir dihitung saat checkout</small><button className="primary full" onClick={checkout}>Lanjut checkout <ArrowRight size={18}/></button><button className="text-link centered" onClick={close}>Lanjut belanja</button></div>}</aside></div>;
}

function ProductModal({product,close,add}) {
  const available=product.variants.filter(v=>v.stock>0); const [variant,setVariant]=useState(available[0]?.name||''); const [qty,setQty]=useState(1); const stock=product.variants.find(v=>v.name===variant)?.stock||0;
  return <div className="overlay modal-overlay" onMouseDown={close}><div className="modal product-modal" onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={close}><X/></button><div className="detail-image"><img src={product.image} alt={product.name}/><span>{product.category}</span></div><div className="detail-copy"><div className="rating"><Star size={14} fill="currentColor"/> 4.9 · 48 ulasan</div><h2>{product.name}</h2><div className="detail-price">{rupiah(product.price)}</div><p>{product.description}</p><hr/><label>Pilih {product.variantLabel}</label><div className="variant-grid">{product.variants.map(v=><button key={v.name} disabled={!v.stock} className={variant===v.name?'active':''} onClick={()=>{setVariant(v.name);setQty(1)}}>{v.name}<small>{v.stock ? `${v.stock} stok` : 'Habis'}</small></button>)}</div><div className="stock-note"><Box size={16}/> Stok tersedia: <b>{stock} unit</b></div><div className="detail-action"><div className="qty-control big"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus/></button><span>{qty}</span><button onClick={()=>setQty(Math.min(stock,qty+1))}><Plus/></button></div><button className="primary" disabled={!stock} onClick={()=>add(variant,qty)}><ShoppingBag size={18}/> Tambah · {rupiah(product.price*qty)}</button></div></div></div></div>;
}

function Checkout({cart,setCart,setProducts,addOrder,close,complete}) {
  const [step,setStep]=useState(1); const [shipping,setShipping]=useState('JNE REG'); const [proof,setProof]=useState(null); const [form,setForm]=useState({name:'',phone:'',address:'',city:'',postal:'',notes:''});
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0); const shippingCost=shipping==='JNE YES'?30000:shipping==='J&T EZ'?16000:18000; const total=subtotal+shippingCost;
  const valid=Object.entries(form).filter(([k])=>!['notes'].includes(k)).every(([,v])=>v.trim());
  const submit=()=>{const order={id:uid('WSO'),createdAt:new Date().toISOString(),customer:form,items:cart,shipping,cost:shippingCost,total,payment:'Transfer Bank BCA',proofName:proof?.name||'',status:'Menunggu Verifikasi',tracking:'Belum tersedia'};addOrder(order);setProducts(current=>current.map(p=>({...p,variants:p.variants.map(v=>{const bought=cart.find(i=>i.productId===p.id&&i.variant===v.name);return bought?{...v,stock:Math.max(0,v.stock-bought.qty)}:v})})));setCart([]);complete();};
  return <div className="overlay modal-overlay"><div className="modal checkout-modal"><div className="checkout-top"><div><span>CHECKOUT AMAN</span><h2>Selesaikan pesanan</h2></div><button className="icon-button" onClick={close}><X/></button></div><div className="steps"><span className={step>=1?'active':''}><b>1</b> Pengiriman</span><i/><span className={step>=2?'active':''}><b>2</b> Pembayaran</span><i/><span className={step>=3?'active':''}><b>3</b> Konfirmasi</span></div><div className="checkout-layout"><div className="checkout-main">
    {step===1&&<div className="form-section"><h3><MapPin/> Alamat pengiriman</h3><div className="form-grid"><Field label="Nama penerima" value={form.name} onChange={v=>setForm({...form,name:v})}/><Field label="Nomor WhatsApp" value={form.phone} onChange={v=>setForm({...form,phone:v})}/><Field label="Alamat lengkap" value={form.address} onChange={v=>setForm({...form,address:v})} wide/><Field label="Kota / Kabupaten" value={form.city} onChange={v=>setForm({...form,city:v})}/><Field label="Kode pos" value={form.postal} onChange={v=>setForm({...form,postal:v})}/></div><h3><Truck/> Pilih pengiriman</h3><div className="shipping-options">{[['JNE REG','2–3 hari','Rp18.000'],['J&T EZ','2–4 hari','Rp16.000'],['JNE YES','1 hari','Rp30.000']].map(opt=><button className={shipping===opt[0]?'active':''} onClick={()=>setShipping(opt[0])} key={opt[0]}><span className="radio">{shipping===opt[0]&&<i/>}</span><span><b>{opt[0]}</b><small>{opt[1]}</small></span><strong>{opt[2]}</strong></button>)}</div></div>}
    {step===2&&<div className="form-section"><h3><CreditCard/> Transfer bank</h3><p className="muted">Transfer sesuai total pembayaran ke rekening berikut.</p><div className="bank-card"><div className="bank-logo">BCA</div><div><small>Nomor rekening</small><b>123 456 7890</b><span>a.n. Warung Seno Indonesia</span></div><button onClick={()=>navigator.clipboard?.writeText('1234567890')}>Salin</button></div><div className="amount-box"><span>Total yang harus dibayar</span><b>{rupiah(total)}</b><small>Mohon transfer hingga 3 digit terakhir</small></div><label className={proof?'upload-box uploaded':'upload-box'}><input type="file" accept="image/*,.pdf" onChange={e=>setProof(e.target.files?.[0])}/>{proof?<><BadgeCheck/><b>Bukti transfer dipilih</b><span>{proof.name}</span><small>Klik untuk ganti file</small></>:<><Upload/><b>Upload bukti transfer</b><span>JPG, PNG, atau PDF · Maks. 5 MB</span></>}</label></div>}
    {step===3&&<div className="form-section"><div className="confirm-icon"><ShieldCheck/></div><h2 className="center-title">Periksa sekali lagi</h2><p className="center muted">Pesanan akan dibuat dan terhubung dengan bukti transfermu.</p><div className="review-box"><div><span>Dikirim kepada</span><b>{form.name}</b><small>{form.address}, {form.city} {form.postal}</small></div><div><span>Kurir</span><b>{shipping}</b></div><div><span>Pembayaran</span><b>Transfer BCA</b><small>{proof?.name}</small></div></div></div>}
    <div className="checkout-nav">{step>1&&<button className="outline" onClick={()=>setStep(step-1)}><ArrowLeft/> Kembali</button>}<button className="primary push" disabled={(step===1&&!valid)||(step===2&&!proof)} onClick={()=>step<3?setStep(step+1):submit()}>{step===3?'Buat pesanan':'Lanjutkan'} <ArrowRight/></button></div>
  </div><OrderSummary cart={cart} subtotal={subtotal} shippingCost={shippingCost} total={total}/></div></div></div>;
}

function Field({label,value,onChange,wide}) { return <label className={wide?'field wide':'field'}><span>{label}</span><input value={value} onChange={e=>onChange(e.target.value)} placeholder={`Masukkan ${label.toLowerCase()}`}/></label>; }
function OrderSummary({cart,subtotal,shippingCost,total}) { return <aside className="order-summary"><h3>Ringkasan pesanan</h3><div className="summary-items">{cart.map(i=><div key={i.key}><img src={i.image}/><span><b>{i.name}</b><small>{i.variant} · {i.qty}x</small></span><strong>{rupiah(i.price*i.qty)}</strong></div>)}</div><div className="summary-money"><span>Subtotal <b>{rupiah(subtotal)}</b></span><span>Pengiriman <b>{rupiah(shippingCost)}</b></span><hr/><span className="total">Total <b>{rupiah(total)}</b></span></div><div className="secure-note"><ShieldCheck/> Pembayaranmu terlindungi</div></aside>; }

function OrdersPage({orders,setOrders}) {
  const [selected,setSelected]=useState(null);
  const statusClass=s=>s.toLowerCase().replaceAll(' ','-');
  return <div className="page narrow"><div className="page-title"><div><span className="eyebrow">RIWAYAT BELANJA</span><h1>Pesanan saya</h1><p>Pantau pembayaran dan perjalanan paketmu di sini.</p></div><Package size={52}/></div>{orders.length?<div className="orders-list">{orders.map(o=><article className="order-card" key={o.id}><div className="order-head"><div><span>NO. PESANAN</span><b>{o.id}</b></div><div><span>TANGGAL</span><b>{new Date(o.createdAt).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'})}</b></div><span className={`status ${statusClass(o.status)}`}>{o.status}</span></div><div className="order-body"><div className="order-products">{o.items.slice(0,2).map(i=><img src={i.image} key={i.key}/>)}<span><b>{o.items.reduce((s,i)=>s+i.qty,0)} barang</b><small>{o.items.map(i=>i.name).join(', ')}</small></span></div><div className="order-ship"><Truck/><span><small>{o.shipping}</small><b>{o.tracking}</b></span></div><div className="order-total"><small>Total pembayaran</small><b>{rupiah(o.total)}</b></div><button className="outline" onClick={()=>setSelected(o)}>Lihat detail</button></div></article>)}</div>:<Empty icon={<Package/>} title="Belum ada pesanan" copy="Pesanan yang sudah dibuat akan muncul di sini."/>}{selected&&<OrderDetail order={selected} close={()=>setSelected(null)}/>}</div>;
}

function OrderDetail({order,close}) { const progress=['Menunggu Verifikasi','Diproses','Dikirim','Selesai'];const current=Math.max(0,progress.indexOf(order.status));return <div className="overlay modal-overlay" onMouseDown={close}><div className="modal order-detail" onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={close}><X/></button><span className="eyebrow">DETAIL PESANAN</span><h2>{order.id}</h2><span className="status">{order.status}</span><div className="tracking-steps">{progress.map((p,i)=><div className={i<=current?'done':''} key={p}><span>{i<current?<Check/>:i+1}</span><b>{p}</b></div>)}</div><div className="detail-columns"><section><h3>Barang pesanan</h3>{order.items.map(i=><div className="detail-order-item" key={i.key}><img src={i.image}/><span><b>{i.name}</b><small>{i.variantLabel}: {i.variant} · {i.qty}x</small></span><strong>{rupiah(i.price*i.qty)}</strong></div>)}</section><section><h3>Pengiriman</h3><p><b>{order.customer.name}</b><br/>{order.customer.phone}<br/>{order.customer.address}, {order.customer.city} {order.customer.postal}</p><hr/><p><b>{order.shipping}</b><br/>Resi: {order.tracking}</p><h3>Pembayaran</h3><p>Transfer BCA<br/><small>Bukti: {order.proofName}</small></p><div className="grand-total"><span>Total</span><b>{rupiah(order.total)}</b></div></section></div></div></div>; }

function AdminPage({products,setProducts,orders,setOrders,edit,notify}) {
  const [tab,setTab]=useState('products'); const revenue=orders.reduce((s,o)=>s+o.total,0); const stock=products.reduce((s,p)=>s+totalStock(p),0);
  const remove=id=>{if(confirm('Hapus produk ini dari katalog?')){setProducts(current=>current.filter(p=>p.id!==id));notify('Produk berhasil dihapus')}};
  const updateOrder=(id,status)=>setOrders(current=>current.map(o=>o.id===id?{...o,status,tracking:status==='Dikirim'&&o.tracking==='Belum tersedia'?`SENO${Date.now().toString().slice(-9)}`:o.tracking}:o));
  return <div className="admin-page"><aside className="admin-sidebar"><div><span>PANEL TOKO</span><h2>Warung Seno</h2></div><nav><button className={tab==='products'?'active':''} onClick={()=>setTab('products')}><Box/> Produk</button><button className={tab==='orders'?'active':''} onClick={()=>setTab('orders')}><Package/> Pesanan {orders.length>0&&<b>{orders.length}</b>}</button></nav><div className="admin-help"><ShieldCheck/><b>Mode demo</b><small>Data tersimpan di browser ini.</small></div></aside><div className="admin-content"><div className="admin-welcome"><div><span className="eyebrow">DASHBOARD TOKO</span><h1>Selamat datang, Seno.</h1><p>Kelola etalase dan pesanan dari satu tempat.</p></div><span className="today">{new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</span></div><div className="stats-grid"><Stat icon={<WalletCards/>} label="Total penjualan" value={rupiah(revenue)}/><Stat icon={<ShoppingBag/>} label="Total pesanan" value={orders.length}/><Stat icon={<Box/>} label="Stok tersedia" value={`${stock} unit`}/><Stat icon={<Clock3/>} label="Perlu diproses" value={orders.filter(o=>o.status==='Menunggu Verifikasi').length}/></div>
  {tab==='products'?<section className="admin-panel"><div className="panel-head"><div><h2>Daftar produk</h2><p>{products.length} produk aktif di etalase</p></div><button className="primary" onClick={()=>edit(false)}><Plus/> Tambah produk</button></div><div className="table-wrap"><table><thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Varian</th><th></th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td><div className="table-product"><img src={p.image}/><span><b>{p.name}</b><small>{p.id}</small></span></div></td><td><span className="soft-chip">{p.category}</span></td><td><b>{rupiah(p.price)}</b></td><td><span className={totalStock(p)<10?'stock-low':''}>{totalStock(p)} unit</span></td><td>{p.variants.length} {p.variantLabel.toLowerCase()}</td><td><div className="table-actions"><button onClick={()=>edit(p)}><Edit3/></button><button className="danger" onClick={()=>remove(p.id)}><Trash2/></button></div></td></tr>)}</tbody></table></div></section>:<section className="admin-panel"><div className="panel-head"><div><h2>Kelola pesanan</h2><p>Verifikasi pembayaran dan atur pengiriman</p></div></div>{orders.length?<div className="admin-orders">{orders.map(o=><div className="admin-order" key={o.id}><div><b>{o.id}</b><small>{o.customer.name} · {o.items.reduce((s,i)=>s+i.qty,0)} barang</small></div><b>{rupiah(o.total)}</b><span className="proof"><ImagePlus/> {o.proofName}</span><select value={o.status} onChange={e=>updateOrder(o.id,e.target.value)}><option>Menunggu Verifikasi</option><option>Diproses</option><option>Dikirim</option><option>Selesai</option><option>Dibatalkan</option></select></div>)}</div>:<Empty icon={<Package/>} title="Belum ada pesanan" copy="Pesanan pelanggan akan muncul di sini."/>}</section>}</div></div>;
}

function Stat({icon,label,value}) { return <div className="stat-card"><span>{icon}</span><div><small>{label}</small><b>{value}</b></div></div>; }

function ProductForm({product,close,save}) {
  const blank={id:uid('WS'),name:'',category:'Pakaian',price:'',description:'',image:'',variantLabel:'Ukuran',variants:[{name:'',stock:0}],featured:false,isNew:true}; const [form,setForm]=useState(product?structuredClone(product):blank);
  const setVariant=(i,key,value)=>setForm({...form,variants:form.variants.map((v,index)=>index===i?{...v,[key]:key==='stock'?Number(value):value}:v)});
  const valid=form.name&&form.price&&form.description&&form.image&&form.variants.every(v=>v.name);
  return <div className="overlay modal-overlay"><form className="modal product-form" onSubmit={e=>{e.preventDefault();save({...form,price:Number(form.price)})}}><div className="checkout-top"><div><span>KELOLA PRODUK</span><h2>{product?'Edit produk':'Tambah produk baru'}</h2></div><button type="button" className="icon-button" onClick={close}><X/></button></div><div className="form-grid"><Field label="Nama produk" value={form.name} onChange={v=>setForm({...form,name:v})} wide/><label className="field"><span>Kategori</span><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Pakaian</option><option>Sepatu</option><option>Hijab</option><option>Aksesori</option><option>Kuliner</option><option>Rumah</option></select></label><label className="field"><span>Harga (Rp)</span><input type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label className="field wide"><span>Deskripsi</span><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows="3"/></label><Field label="URL gambar produk" value={form.image} onChange={v=>setForm({...form,image:v})} wide/><Field label="Nama jenis varian" value={form.variantLabel} onChange={v=>setForm({...form,variantLabel:v})}/><label className="check-field"><input type="checkbox" checked={form.featured} onChange={e=>setForm({...form,featured:e.target.checked})}/><span>Produk unggulan</span></label></div><div className="variant-editor"><div><h3>Varian & stok</h3><button type="button" onClick={()=>setForm({...form,variants:[...form.variants,{name:'',stock:0}]})}><Plus/> Tambah varian</button></div>{form.variants.map((v,i)=><div className="variant-row" key={i}><input placeholder={`Contoh: ${form.variantLabel==='Ukuran'?'M':'Mocca'}`} value={v.name} onChange={e=>setVariant(i,'name',e.target.value)}/><input type="number" min="0" placeholder="Stok" value={v.stock} onChange={e=>setVariant(i,'stock',e.target.value)}/><button type="button" disabled={form.variants.length===1} onClick={()=>setForm({...form,variants:form.variants.filter((_,x)=>x!==i)})}><Trash2/></button></div>)}</div><div className="form-actions"><button type="button" className="outline" onClick={close}>Batal</button><button className="primary" disabled={!valid}>Simpan produk</button></div></form></div>;
}

function Empty({icon,title,copy}) { return <div className="empty-state"><span>{icon}</span><h3>{title}</h3><p>{copy}</p></div>; }

function Footer({navigate}) { return <footer><div className="footer-main"><div className="footer-brand"><button className="brand" onClick={()=>navigate('home')}><span className="brand-mark light">WS</span><span><b>Warung Seno</b><small>PILIHAN LOKAL</small></span></button><p>Produk lokal yang dipilih dengan hati, dikirim dengan penuh perhatian.</p></div><div><b>Jelajahi</b><button onClick={()=>navigate('shop')}>Semua produk</button><button onClick={()=>navigate('orders')}>Pesanan saya</button><button onClick={()=>navigate('admin')}>Kelola toko</button></div><div><b>Bantuan</b><span>Cara belanja</span><span>Pengiriman</span><span>Pembayaran</span></div><div><b>Pembayaran & kirim</b><div className="payment-badges"><span>BCA</span><span>JNE</span><span>J&T</span></div></div></div><div className="footer-bottom">© 2026 Warung Seno. Dibuat dengan niat baik di Indonesia.<span>Privasi · Syarat & Ketentuan</span></div></footer>; }

export default App;
