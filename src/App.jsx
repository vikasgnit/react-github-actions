import { useState } from 'react'
import './App.css'

const products = [
  { name: 'Classic Smart Watch', price: 99, oldPrice: 129, image: '/images/product-1.jpg', rating: 5 },
  { name: 'Premium Headphones', price: 149, oldPrice: 189, image: '/images/product-2.jpg', rating: 4 },
  { name: 'Modern Sports Shoes', price: 79, oldPrice: 99, image: '/images/product-3.jpg', rating: 5 },
  { name: 'Designer Handbag', price: 119, oldPrice: 159, image: '/images/product-4.jpg', rating: 4 },
]

const categories = [
  ['Women Fashion', '/images/category-1.jpg'],
  ['Men Style', '/images/category-2.jpg'],
  ['Kids Collection', '/images/category-3.jpg'],
  ['Electronics', '/images/category-4.jpg'],
]

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [wishlistCount, setWishlistCount] = useState(0)
  const [slide, setSlide] = useState(0)
  const slides = ['/images/slider-1.jpg', '/images/slider-2.jpg', '/images/slider-3.jpg']

  return (
    <div className="store">
      <header>
        <div className="top-bar">
          <span>vikas.cloudops@gmail.com</span>
          <span>+012-345-6789</span>
        </div>

        <nav className="nav-bar">
          <a className="brand" href="#">E STORE</a>
          <div className="nav-links">
            <a className="active" href="#">Home</a>
            <a href="#products">Products</a>
            <a href="#categories">Categories</a>
            <a href="#contact">Contact Us</a>
          </div>
          <button className="account">My Account</button>
        </nav>

        <div className="bottom-bar">
          <a className="logo" href="#"><img src="/images/logo.png" alt="E Store" /></a>
          <div className="search">
            <input aria-label="Search products" placeholder="Search products" />
            <button aria-label="Search">&#128269;</button>
          </div>
          <div className="actions">
            <button aria-label="Wishlist">&#9825;<span>{wishlistCount}</span></button>
            <button aria-label="Cart">&#128722;<span>{cartCount}</span></button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <aside className="category-menu">
            {['Home', 'Best Selling', 'New Arrivals', 'Fashion & Beauty', 'Kids & Babies', 'Men & Women', 'Gadgets & Accessories', 'Electronics'].map((item, index) => (
              <a href="#categories" key={item}><span>{['⌂','★','＋','♛','♟','◆','▣','▦'][index]}</span>{item}</a>
            ))}
          </aside>
          <div className="hero-slider">
            <img src={slides[slide]} alt="Featured collection" />
            <div className="hero-copy">
              <p>New Season Collection</p>
              <h1>Style that<br />defines you</h1>
              <button onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}>Shop Now</button>
            </div>
            <div className="slide-dots">
              {slides.map((_, index) => (
                <button key={index} className={slide === index ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Go to slide ${index + 1}`} />
              ))}
            </div>
          </div>
          <div className="hero-promos">
            <div><img src="/images/category-1.jpg" alt="Women fashion" /><span>Women Fashion</span></div>
            <div><img src="/images/category-2.jpg" alt="Men fashion" /><span>Men Fashion</span></div>
          </div>
        </section>

        <section className="brand-strip" aria-label="Trusted brands">
          {[1,2,3,4,5,6].map(number => <img key={number} src={`/images/brand-${number}.png`} alt={`Brand ${number}`} />)}
        </section>

        <section className="features">
          {[
            ['Secure Payment', '100% secure checkout'],
            ['Fast Delivery', 'Delivery across the country'],
            ['Easy Returns', '30 day return policy'],
            ['24/7 Support', 'We are here to help'],
          ].map(([title, text]) => (
            <div key={title}><span>◆</span><div><h3>{title}</h3><p>{text}</p></div></div>
          ))}
        </section>

        <section className="categories" id="categories">
          {categories.map(([title, image]) => (
            <a className="category-card" href="#products" key={title}>
              <img src={image} alt={title} />
              <span>{title}</span>
            </a>
          ))}
        </section>

        <section className="callout" id="contact">
          <div><p>NEED HELP?</p><h2>Call us for any queries</h2></div>
          <strong>+012-345-6789</strong>
        </section>

        <section className="products" id="products">
          <div className="section-heading"><p>HAND PICKED</p><h2>Featured Products</h2></div>
          <div className="product-grid">
            {products.map(product => (
              <article className="product-card" key={product.name}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <div className="product-actions">
                    <button onClick={() => setCartCount(count => count + 1)} title="Add to cart">Cart</button>
                    <button onClick={() => setWishlistCount(count => count + 1)} title="Add to wishlist">♡</button>
                  </div>
                </div>
                <h3>{product.name}</h3>
                <div className="rating">{'★'.repeat(product.rating)}<span>{'★'.repeat(5 - product.rating)}</span></div>
                <div className="price"><strong>${product.price}</strong><del>${product.oldPrice}</del></div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div><h3>E STORE</h3><p>Your favorite place for fashion, electronics and everyday essentials.</p></div>
        <div><h3>Shop</h3><a href="#products">Featured Products</a><a href="#categories">Categories</a></div>
        <div><h3>Contact</h3><p>vikas@queuebuster.co</p><p>+012-345-6789</p></div>
      </footer>
    </div>
  )
}

export default App
