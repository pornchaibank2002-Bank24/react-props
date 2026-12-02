import Button from './component/button'
import './App.css'

function App() {
  return (
    <main className="shop-page">
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-image-placeholder"></div>

          <Button
            buttonText="Learn More"
            buttonStyle="learn-button"
          />
        </div>
      </section>

      <section className="featured-products">
        <h1>Featured Products</h1>

        <div className="product-list">
          <article className="product-card">
            <div className="product-image">300 × 300</div>
            <h2>Premium Bluetooth Headphones</h2>
            <p>2,400 Baht</p>

            {/* Product อันที่ 1 */}
            <Button
              buttonText="Add to Cart"
              buttonStyle="add-to-cart-button"
            />
          </article>

          <article className="product-card">
            <div className="product-image">300 × 300</div>
            <h2>Classic Leather Watch</h2>
            <p>4,000 Baht</p>

            {/* Product อันที่ 2 */}
            <Button
              buttonText="Add to Cart"
              buttonStyle="add-to-cart-button"
            />
          </article>

          <article className="product-card">
            <div className="product-image">300 × 300</div>
            <h2>Organic Green Tea</h2>
            <p>79.99 Baht</p>

            {/* Product อันที่ 3 */}
            <Button
              buttonText="Add to Cart"
              buttonStyle="add-to-cart-button-secondary"
            />
          </article>
        </div>
      </section>

      <footer className="site-footer">
        © 2023 Your Ecommerce Store. All rights reserved.
      </footer>
    </main>
  )
}

export default App