"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { categoryPaths, formatPrice, products, type Category, type Product } from "@/lib/products";

type CartItem = { id: string; quantity: number; size?: string };

const navItems = [
  ["New Arrivals", "/new-arrivals"],
  ["Necklaces", "/necklaces"],
  ["Earrings", "/earrings"],
  ["Rings", "/rings"],
  ["Bracelets", "/bracelets"],
] as const;

const categoryIntros: Record<string, { eyebrow: string; title: string; copy: string }> = {
  "/new-arrivals": {
    eyebrow: "Collection 01 / 2026",
    title: "New Arrivals",
    copy: "A study in luminous surfaces, soft movement and the quiet poetry of objects made by hand.",
  },
  "/necklaces": {
    eyebrow: "Close to the heart",
    title: "Necklaces",
    copy: "Fine chains and sculptural forms, designed to sit lightly against the skin.",
  },
  "/earrings": {
    eyebrow: "Framing the face",
    title: "Earrings",
    copy: "From delicate pearl drops to softly irregular hoops, each pair is made to move with you.",
  },
  "/rings": {
    eyebrow: "Small rituals",
    title: "Rings",
    copy: "Tactile bands and singular shapes, created for stacking, collecting and keeping close.",
  },
  "/bracelets": {
    eyebrow: "An everyday gesture",
    title: "Bracelets",
    copy: "Fluid links and polished cuffs drawn around the wrist in lines of silver and gold.",
  },
};

export default function Storefront() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      setWishlist(JSON.parse(localStorage.getItem("etera-wishlist") || "[]"));
      setCart(JSON.parse(localStorage.getItem("etera-cart") || "[]"));
    } catch {
      setWishlist([]);
      setCart([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("etera-wishlist", JSON.stringify(wishlist));
    localStorage.setItem("etera-cart", JSON.stringify(cart));
  }, [wishlist, cart, hydrated]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    const timer = window.setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((element) => reveal.observe(element));
    }, 80);
    return () => {
      window.clearTimeout(timer);
      reveal.disconnect();
    };
  }, [pathname]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleWishlist = (id: string) => {
    setWishlist((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const addToCart = (id: string, size?: string) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === id && item.size === size);
      if (existing) {
        return current.map((item) =>
          item.id === id && item.size === size ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { id, quantity: 1, size }];
    });
    setNotice("Added to your bag");
    window.setTimeout(() => setNotice(""), 2200);
  };

  const updateQuantity = (index: number, quantity: number) => {
    setCart((current) =>
      quantity < 1 ? current.filter((_, itemIndex) => itemIndex !== index) : current.map((item, itemIndex) => itemIndex === index ? { ...item, quantity } : item),
    );
  };

  const page = getPageType(pathname);

  return (
    <div className={`site-shell page-${page}`}>
      <Header pathname={pathname} menuOpen={menuOpen} setMenuOpen={setMenuOpen} wishlistCount={wishlist.length} cartCount={cartCount} scrolled={scrollY > 30} />
      <main>
        {page === "home" && <HomePage wishlist={wishlist} toggleWishlist={toggleWishlist} scrollY={scrollY} />}
        {page === "collection" && <CollectionPage pathname={pathname} wishlist={wishlist} toggleWishlist={toggleWishlist} />}
        {page === "product" && <ProductPage pathname={pathname} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} />}
        {page === "wishlist" && <WishlistPage ids={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} />}
        {page === "cart" && <CartPage cart={cart} updateQuantity={updateQuantity} />}
        {page === "checkout" && <CheckoutPage cart={cart} clearCart={() => setCart([])} />}
        {page === "about" && <AboutPage />}
      </main>
      {page !== "checkout" && <Footer />}
      <div className={`cart-notice ${notice ? "is-shown" : ""}`} role="status">{notice}</div>
    </div>
  );
}

function getPageType(pathname: string) {
  if (pathname === "/") return "home";
  if (pathname === "/wishlist") return "wishlist";
  if (pathname === "/cart") return "cart";
  if (pathname === "/checkout") return "checkout";
  if (pathname === "/about") return "about";
  if (pathname.startsWith("/product/")) return "product";
  return "collection";
}

function Header({ pathname, menuOpen, setMenuOpen, wishlistCount, cartCount, scrolled }: {
  pathname: string;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  wishlistCount: number;
  cartCount: number;
  scrolled: boolean;
}) {
  return (
    <>
      <header className={`site-header ${scrolled || pathname !== "/" ? "is-solid" : ""}`}>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open navigation" aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => <Link key={href} className={pathname === href ? "active" : ""} href={href}>{label}</Link>)}
        </nav>
        <Link href="/" className="wordmark" aria-label="ÉTERA home"> ÉTERA </Link>
        <nav className="utility-nav" aria-label="Shopping links">
          <Link href="/about" className="about-link">About</Link>
          <Link href="/wishlist" aria-label={`Wishlist with ${wishlistCount} items`}>Wishlist <sup>{wishlistCount}</sup></Link>
          <Link href="/cart" aria-label={`Bag with ${cartCount} items`}>Bag <sup>{cartCount}</sup></Link>
        </nav>
      </header>
      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation">×</button>
        <div className="mobile-wordmark">ÉTERA</div>
        <nav>
          {navItems.map(([label, href], index) => <Link key={href} href={href}><span>0{index + 1}</span>{label}</Link>)}
          <Link href="/about"><span>06</span>About</Link>
        </nav>
        <div className="mobile-utility"><Link href="/wishlist">Wishlist ({wishlistCount})</Link><Link href="/cart">Bag ({cartCount})</Link></div>
      </div>
    </>
  );
}

function HomePage({ wishlist, toggleWishlist, scrollY }: { wishlist: string[]; toggleWishlist: (id: string) => void; scrollY: number }) {
  return (
    <>
      <section className="hero">
        <div className="hero-image-wrap" style={{ transform: `scale(${1 + Math.min(scrollY, 700) / 7000}) translateY(${Math.min(scrollY, 700) * 0.08}px)` }}>
          <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=2200&q=92" alt="Gold earrings on a softly lit neutral background" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Collection 01 / 2026</p>
          <h1>Objects<br />of <em>Light</em></h1>
          <p className="hero-intro">Jewelry for the quiet, luminous moments in between.</p>
          <Link href="/new-arrivals" className="text-link light">Discover the collection <span>↗</span></Link>
        </div>
        <div className="hero-side-copy">Designed in Copenhagen<br />Made slowly, worn often</div>
        <a className="scroll-cue" href="#new-collection">Scroll <span>↓</span></a>
      </section>

      <section className="new-collection section-pad" id="new-collection">
        <div className="section-index reveal">01 / New collection</div>
        <div className="collection-intro reveal">
          <h2>The Poetry<br />of <em>Form</em></h2>
          <div>
            <p>Our new collection finds beauty in imperfection—organic pearls, hand-shaped curves and polished surfaces that change with the light.</p>
            <Link href="/new-arrivals" className="text-link">Explore new arrivals <span>↗</span></Link>
          </div>
        </div>
        <div className="collection-visuals reveal">
          <figure className="portrait-image"><img src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1200&q=90" alt="Fine gold necklaces arranged in an editorial still life" /></figure>
          <figure className="detail-image"><img src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1100&q=90" alt="Close detail of hand-finished jewelry" /></figure>
          <p className="vertical-note">A study in softness and strength</p>
        </div>
      </section>

      <section className="featured section-pad">
        <div className="section-heading reveal">
          <div className="section-index">02 / Selected pieces</div>
          <h2>Jewelry, considered.</h2>
          <Link href="/new-arrivals" className="text-link">View all pieces <span>↗</span></Link>
        </div>
        <div className="featured-grid">
          {products.filter((product) => product.featured).slice(0, 3).map((product, index) => (
            <ProductCard key={product.id} product={product} wishlist={wishlist} toggleWishlist={toggleWishlist} className={`reveal stagger-${index + 1}`} />
          ))}
        </div>
      </section>

      <section className="campaign reveal">
        <div className="campaign-image"><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=2400&q=92" alt="Editorial arrangement of jewelry in warm natural light" /></div>
        <div className="campaign-copy">
          <p className="eyebrow">Campaign No. 01</p>
          <h2>Held<br /><em>in time</em></h2>
          <p>An intimate portrait of gesture, memory and the pieces that become part of us.</p>
          <Link href="/about" className="text-link light">View the story <span>↗</span></Link>
        </div>
      </section>

      <section className="shop-grid section-pad">
        <div className="section-heading reveal">
          <div className="section-index">03 / The collection</div>
          <h2>Pieces to keep</h2>
          <span className="product-count">{products.length} pieces</span>
        </div>
        <div className="product-grid">
          {products.slice(0, 8).map((product, index) => (
            <ProductCard key={product.id} product={product} wishlist={wishlist} toggleWishlist={toggleWishlist} className={`reveal stagger-${(index % 3) + 1}`} />
          ))}
        </div>
        <div className="center-link reveal"><Link href="/new-arrivals" className="outline-button">View the complete collection</Link></div>
      </section>

      <section className="brand-story section-pad">
        <div className="story-image reveal"><img src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1400&q=90" alt="Jeweler working with delicate gold pieces" /></div>
        <div className="story-copy reveal">
          <div className="section-index">04 / Our philosophy</div>
          <h2>Made slowly.<br /><em>Kept forever.</em></h2>
          <p className="dropcap">ÉTERA was founded on a simple idea: that the objects closest to us should carry meaning. Each piece is designed in Copenhagen and made in small editions by trusted craftspeople.</p>
          <p>We choose recycled precious metals, traceable stones and thoughtful production over passing trends.</p>
          <Link href="/about" className="text-link">Our materials &amp; makers <span>↗</span></Link>
        </div>
      </section>

      <Newsletter />
    </>
  );
}

function CollectionPage({ pathname, wishlist, toggleWishlist }: { pathname: string; wishlist: string[]; toggleWishlist: (id: string) => void }) {
  const details = categoryIntros[pathname] || categoryIntros["/new-arrivals"];
  const categoryName = details.title as Category;
  const selected = pathname === "/new-arrivals" ? products.filter((product) => product.isNew) : products.filter((product) => product.category === categoryName);
  const [sort, setSort] = useState("featured");
  const sorted = useMemo(() => [...selected].sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0), [selected, sort]);

  return (
    <>
      <section className="collection-hero">
        <p className="eyebrow reveal">{details.eyebrow}</p>
        <h1 className="reveal">{details.title}</h1>
        <p className="reveal">{details.copy}</p>
      </section>
      <section className="collection-list section-pad">
        <div className="collection-toolbar reveal">
          <span>{sorted.length.toString().padStart(2, "0")} pieces</span>
          <div className="category-links">
            {Object.entries(categoryPaths).map(([label, href]) => <Link className={pathname === href ? "active" : ""} href={href} key={href}>{label}</Link>)}
          </div>
          <label>Sort <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></label>
        </div>
        <div className="product-grid collection-product-grid">
          {sorted.map((product, index) => <ProductCard key={product.id} product={product} wishlist={wishlist} toggleWishlist={toggleWishlist} className={`reveal stagger-${(index % 3) + 1}`} />)}
        </div>
      </section>
      <Newsletter />
    </>
  );
}

function ProductCard({ product, wishlist, toggleWishlist, className = "" }: { product: Product; wishlist: string[]; toggleWishlist: (id: string) => void; className?: string }) {
  const wished = wishlist.includes(product.id);
  return (
    <article className={`product-card ${className}`}>
      <div className="product-image">
        <Link href={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img className="primary-image" src={product.image} alt={product.name} />
          <img className="secondary-image" src={product.altImage} alt="" />
        </Link>
        {product.isNew && <span className="new-label">New</span>}
        <button className={`wish-button ${wished ? "is-wished" : ""}`} onClick={() => toggleWishlist(product.id)} aria-label={`${wished ? "Remove" : "Add"} ${product.name} ${wished ? "from" : "to"} wishlist`}>{wished ? "♥" : "♡"}</button>
      </div>
      <div className="product-meta"><div><h3><Link href={`/product/${product.id}`}>{product.name}</Link></h3><p>{product.material}</p></div><span>{formatPrice(product.price)}</span></div>
    </article>
  );
}

function ProductPage({ pathname, wishlist, toggleWishlist, addToCart }: { pathname: string; wishlist: string[]; toggleWishlist: (id: string) => void; addToCart: (id: string, size?: string) => void }) {
  const id = pathname.split("/").filter(Boolean).pop();
  const product = products.find((item) => item.id === id) || products[0];
  const [size, setSize] = useState(product.category === "Rings" ? "52" : "One size");
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);

  return (
    <>
      <section className="product-detail">
        <div className="product-gallery">
          <figure><img src={product.image} alt={product.name} /></figure>
          <figure><img src={product.altImage} alt={`${product.name} detail`} /></figure>
        </div>
        <aside className="product-info">
          <p className="eyebrow">{product.category} / Collection 01</p>
          <h1>{product.name}</h1>
          <p className="product-price">{formatPrice(product.price)}</p>
          <p className="product-description">{product.description}</p>
          {product.category === "Rings" && <label className="size-select">Select size <select value={size} onChange={(event) => setSize(event.target.value)}><option>48</option><option>50</option><option>52</option><option>54</option><option>56</option></select></label>}
          <button className="add-button" onClick={() => addToCart(product.id, size)}>Add to bag <span>{formatPrice(product.price)}</span></button>
          <button className="wishlist-detail" onClick={() => toggleWishlist(product.id)}>{wishlist.includes(product.id) ? "♥ Saved to wishlist" : "♡ Add to wishlist"}</button>
          <div className="product-notes">
            <details open><summary>Details &amp; materials</summary><p>{product.material}. Each piece is finished by hand, so subtle variations are part of its character.</p></details>
            <details><summary>Delivery &amp; returns</summary><p>Complimentary delivery on orders over €250. Returns are accepted within 14 days.</p></details>
            <details><summary>Care</summary><p>Store separately in its pouch and avoid direct contact with fragrance or water.</p></details>
          </div>
          <p className="made-note">Made in small editions<br />Complimentary signature packaging</p>
        </aside>
      </section>
      {related.length > 0 && <section className="related section-pad"><div className="section-heading"><div className="section-index">You may also like</div><h2>In the same light</h2></div><div className="featured-grid">{related.map((item) => <ProductCard key={item.id} product={item} wishlist={wishlist} toggleWishlist={toggleWishlist} />)}</div></section>}
    </>
  );
}

function WishlistPage({ ids, toggleWishlist, addToCart }: { ids: string[]; toggleWishlist: (id: string) => void; addToCart: (id: string) => void }) {
  const saved = products.filter((product) => ids.includes(product.id));
  return (
    <section className="utility-page section-pad">
      <div className="utility-heading"><p className="eyebrow">Saved for later</p><h1>Wishlist</h1><span>{saved.length.toString().padStart(2, "0")} pieces</span></div>
      {saved.length ? <div className="wishlist-grid">{saved.map((product) => <article className="wishlist-row" key={product.id}><Link href={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link><div><p>{product.category}</p><h2><Link href={`/product/${product.id}`}>{product.name}</Link></h2><span>{formatPrice(product.price)}</span><button onClick={() => addToCart(product.id)}>Add to bag</button><button onClick={() => toggleWishlist(product.id)}>Remove</button></div></article>)}</div> : <EmptyState title="Nothing saved yet" copy="Create a personal edit of pieces you love, and return to them whenever you like." link="/new-arrivals" label="Explore the collection" />}
    </section>
  );
}

function CartPage({ cart, updateQuantity }: { cart: CartItem[]; updateQuantity: (index: number, quantity: number) => void }) {
  const lines = cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.id) || products[0] }));
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  return (
    <section className="cart-page section-pad">
      <div className="utility-heading"><p className="eyebrow">Your selection</p><h1>Shopping bag</h1><span>{cart.reduce((sum, item) => sum + item.quantity, 0).toString().padStart(2, "0")} pieces</span></div>
      {lines.length ? <div className="cart-layout"><div className="cart-lines">{lines.map((line, index) => <article className="cart-line" key={`${line.id}-${line.size}`}><Link href={`/product/${line.product.id}`}><img src={line.product.image} alt={line.product.name} /></Link><div className="cart-line-copy"><div><p>{line.product.category}</p><h2>{line.product.name}</h2><span>{line.size}</span></div><div className="quantity-control" aria-label={`Quantity for ${line.product.name}`}><button onClick={() => updateQuantity(index, line.quantity - 1)} aria-label="Decrease quantity">−</button><span>{line.quantity}</span><button onClick={() => updateQuantity(index, line.quantity + 1)} aria-label="Increase quantity">+</button></div><strong>{formatPrice(line.product.price * line.quantity)}</strong><button className="remove-line" onClick={() => updateQuantity(index, 0)}>Remove</button></div></article>)}</div><aside className="order-summary"><h2>Summary</h2><div><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div><div><span>Delivery</span><span>Complimentary</span></div><p>Taxes and duties are included. This prototype does not process real payments.</p><div className="summary-total"><span>Total</span><span>{formatPrice(subtotal)}</span></div><Link href="/checkout" className="add-button">Continue to checkout <span>→</span></Link><Link href="/new-arrivals" className="continue-link">Continue shopping</Link></aside></div> : <EmptyState title="Your bag is empty" copy="Discover jewelry made for everyday rituals and lasting memories." link="/new-arrivals" label="Explore the collection" />}
    </section>
  );
}

function CheckoutPage({ cart, clearCart }: { cart: CartItem[]; clearCart: () => void }) {
  const [complete, setComplete] = useState(false);
  const subtotal = cart.reduce((sum, item) => sum + (products.find((product) => product.id === item.id)?.price || 0) * item.quantity, 0);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); clearCart(); setComplete(true); window.scrollTo(0, 0); };
  if (complete) return <section className="order-complete"><p className="eyebrow">Order confirmed / ET—260818</p><h1>Thank you.</h1><p>Your selection has been reserved. A confirmation would be sent to your email in a live store.</p><Link href="/" className="outline-button">Return home</Link></section>;
  return (
    <section className="checkout-page">
      <div className="checkout-form-wrap"><p className="eyebrow">Secure checkout</p><h1>Complete your order</h1>{cart.length ? <form onSubmit={submit} className="checkout-form"><fieldset><legend>01 / Contact</legend><label>Email address<input required type="email" placeholder="you@example.com" /></label></fieldset><fieldset><legend>02 / Delivery</legend><div className="field-row"><label>First name<input required /></label><label>Last name<input required /></label></div><label>Address<input required /></label><div className="field-row"><label>Postal code<input required /></label><label>City<input required /></label></div><label>Country<select><option>China</option><option>Denmark</option><option>France</option><option>United Kingdom</option><option>United States</option></select></label></fieldset><fieldset><legend>03 / Payment</legend><div className="prototype-card"><span>Prototype checkout</span><p>No real payment details are collected. Submit to preview the completed order experience.</p></div></fieldset><button className="add-button" type="submit">Place prototype order <span>{formatPrice(subtotal)}</span></button></form> : <EmptyState title="Your bag is empty" copy="Add a piece before continuing to checkout." link="/new-arrivals" label="Explore the collection" />}</div>
      <aside className="checkout-summary"><Link href="/" className="checkout-logo">ÉTERA</Link><h2>Your order</h2>{cart.map((item) => { const product = products.find((entry) => entry.id === item.id) || products[0]; return <div className="checkout-line" key={`${item.id}-${item.size}`}><img src={product.image} alt="" /><div><span>{product.name}</span><small>Qty {item.quantity}</small></div><strong>{formatPrice(product.price * item.quantity)}</strong></div>; })}<div className="summary-total"><span>Total</span><span>{formatPrice(subtotal)}</span></div><p>Complimentary worldwide delivery</p></aside>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <section className="about-hero"><div><p className="eyebrow">Copenhagen / Est. 2021</p><h1>Jewelry as<br /><em>a quiet language.</em></h1></div><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1800&q=92" alt="Fine jewelry in the ÉTERA studio" /></section>
      <section className="about-intro section-pad reveal"><div className="section-index">Our story</div><p className="large-copy">ÉTERA creates modern heirlooms that hold the traces of the hands that made them—and the lives that wear them.</p><div className="two-column-copy"><p>Founded in Copenhagen, our studio brings together Scandinavian restraint and the sensuality of traditional goldsmithing. We begin each piece with a line, a curve, or the memory of something found in nature.</p><p>Our collections are intentionally small. Working slowly gives our craftspeople time to honour the material and allows us to make only what is truly needed.</p></div></section>
      <section className="values-grid section-pad"><figure className="reveal"><img src="https://images.unsplash.com/photo-1603561596112-db1d7d140b8c?auto=format&fit=crop&w=1300&q=90" alt="Jewelry making detail" /><figcaption>01 / Made by hand</figcaption></figure><div className="values-copy reveal"><p className="eyebrow">The ÉTERA standard</p><h2>Precious in every sense.</h2>{[["Recycled metals", "We use recycled silver and gold wherever possible, without compromising purity or finish."], ["Responsible stones", "Our stones are traceable, lab-grown or reclaimed from existing jewelry."], ["Small editions", "Limited production means less waste, more attention and pieces with individual character."]].map(([title, copy], index) => <div className="value" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div></section>
      <Newsletter />
    </>
  );
}

function Newsletter() {
  const [joined, setJoined] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setJoined(true); };
  return <section className="newsletter"><p className="eyebrow">Letters from the studio</p><h2>{joined ? "Welcome to our world." : <>A little beauty,<br /><em>from time to time.</em></>}</h2>{joined ? <p>Thank you for joining. Our next studio letter will find you soon.</p> : <form onSubmit={submit}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" required type="email" placeholder="Your email address" /><button type="submit">Subscribe <span>→</span></button></form>}<small>New pieces, studio stories and private invitations. No noise.</small></section>;
}

function EmptyState({ title, copy, link, label }: { title: string; copy: string; link: string; label: string }) {
  return <div className="empty-state"><span>○</span><h2>{title}</h2><p>{copy}</p><Link className="outline-button" href={link}>{label}</Link></div>;
}

function Footer() {
  return <footer><div className="footer-main"><Link href="/" className="footer-logo">ÉTERA</Link><div><h3>Shop</h3>{navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div><div><h3>Discover</h3><Link href="/about">Our story</Link><a href="mailto:studio@etera.example">Contact</a><a href="#">Shipping &amp; returns</a><a href="#">Jewelry care</a></div><div><h3>Visit</h3><p>Frederiksgade 12<br />1265 Copenhagen K<br />By appointment</p></div></div><div className="footer-bottom"><span>© 2026 ÉTERA</span><span>Designed with intention</span><div><a href="#">Instagram</a><a href="#">Pinterest</a></div></div></footer>;
}
