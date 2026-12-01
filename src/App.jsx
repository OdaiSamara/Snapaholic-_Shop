import { useCallback, useMemo, useState } from 'react'
import AnnouncementBar from './components/AnnouncementBar.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TrustBar from './components/TrustBar.jsx'
import SectionHeading from './components/SectionHeading.jsx'
import CategoryCard from './components/CategoryCard.jsx'
import ProductCard from './components/ProductCard.jsx'
import BrandsSection from './components/BrandsSection.jsx'
import FAQ from './components/FAQ.jsx'
import Newsletter from './components/Newsletter.jsx'
import Footer from './components/Footer.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Toast from './components/Toast.jsx'
import { brands, categories, faqs, products } from './data/storeData.js'

export default function App() {
  const [activeTab, setActiveTab] = useState('best')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [saleOnly, setSaleOnly] = useState(false)
  const [showAllProducts, setShowAllProducts] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  const notify = useCallback((message) => setToast(message), [])
  const closeToast = useCallback(() => setToast(''), [])
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const visibleProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return products.filter((product) => {
      const matchesTab =
        Boolean(selectedCategory || normalizedQuery || showAllProducts) ||
        (saleOnly
          ? Boolean(product.originalPrice)
          : product.kind === activeTab ||
            (activeTab === 'best' && product.bestseller))
      const matchesCategory =
        !selectedCategory || product.category === selectedCategory
      const searchableText =
        `${product.brand} ${product.name} ${product.category}`.toLowerCase()
      const matchesSearch =
        !normalizedQuery || searchableText.includes(normalizedQuery)

      return matchesTab && matchesCategory && matchesSearch
    })
  }, [
    activeTab,
    searchQuery,
    selectedCategory,
    saleOnly,
    showAllProducts,
  ])

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentItems, { ...product, quantity: 1 }]
    })

    notify('Product added to your cart')
  }

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    )
  }

  const scrollToProducts = () => {
    document
      .getElementById('products')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const search = (query) => {
    setSearchQuery(query)
    setSelectedCategory('')
    setSaleOnly(false)
    setShowAllProducts(false)
    scrollToProducts()
  }

  const selectCategory = (categoryId) => {
    setSelectedCategory(categoryId === 'limited' ? '' : categoryId)
    setSearchQuery('')
    setSaleOnly(false)
    setShowAllProducts(false)
    scrollToProducts()
  }

  const selectSale = () => {
    setSelectedCategory('')
    setSearchQuery('')
    setSaleOnly(true)
    setShowAllProducts(false)
    scrollToProducts()
  }

  const clearProductFilters = () => {
    setSelectedCategory('')
    setSearchQuery('')
    setSaleOnly(false)
    setShowAllProducts(false)
    setActiveTab('best')
  }

  const toggleAllProducts = () => {
    if (showAllProducts) {
      setShowAllProducts(false)
      setActiveTab('best')
      return
    }

    setShowAllProducts(true)
  }

  const productSectionTitle = searchQuery
    ? 'Search Results'
    : saleOnly
      ? 'Sale'
      : selectedCategory
        ? categories.find((category) => category.id === selectedCategory)?.title
        : showAllProducts
          ? 'All Products'
          : activeTab === 'new'
            ? 'New Arrivals'
            : 'Bestsellers'

  const hasProductFilters =
    Boolean(searchQuery || selectedCategory || saleOnly || showAllProducts)
  const showProductTabs =
    !searchQuery && !selectedCategory && !saleOnly && !showAllProducts
  const showViewAllButton = !searchQuery && !selectedCategory && !saleOnly

  return (
    <div dir="ltr" className="min-h-screen bg-white text-ink">
      <AnnouncementBar />
      <Header
        cartCount={cartCount}
        onSearch={search}
        onSelectCategory={selectCategory}
        onSelectSale={selectSale}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero />
        <TrustBar />

        <section
          id="categories"
          className="container-shell section-space"
        >
          <SectionHeading
            title="Shop by Category"
            linkText="View All"
            linkHref="#products"
          />
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onSelect={selectCategory}
              />
            ))}
          </div>
        </section>

        <section
          id="products"
          className="container-shell section-space scroll-mt-32"
        >
          <SectionHeading title={productSectionTitle} />

          {showProductTabs && (
            <div className="product-tabs" role="tablist" aria-label="Product lists">
              {[
                ['best', 'Bestsellers'],
                ['new', 'New Arrivals'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  onClick={() => setActiveTab(key)}
                  className={
                    activeTab === key
                      ? 'product-tab is-active'
                      : 'product-tab'
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {hasProductFilters && (
            <button
              type="button"
              onClick={clearProductFilters}
              className="mb-4 text-sm font-bold text-[#806200] underline"
            >
              View Bestsellers
            </button>
          )}

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-cream py-14 text-center">
              <p className="text-sm font-bold">No matching products found</p>
              <p className="mt-2 text-xs text-stone-500">
                Try another search term.
              </p>
            </div>
          )}

          {showViewAllButton && (
            <button
              type="button"
              className="product-view-all"
              onClick={toggleAllProducts}
            >
              {showAllProducts ? 'Show Bestsellers' : 'View all products'}
              <span aria-hidden="true">→</span>
            </button>
          )}
        </section>

        <BrandsSection brands={brands} />

        <section className="container-shell vvip-section">
          <div className="vvip-copy">
            <span className="vvip-label">EXCLUSIVE BEAUTY</span>
            <h2>Beauty perks, before everyone else</h2>
            <p>
              Get early access to limited editions and exclusive offers on your
              favorite beauty essentials.
            </p>
            <a href="#categories">
              Explore the benefits <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="vvip-perks" aria-label="VVIP membership benefits">
            <div>
              <span>01</span>
              <p>Early access to limited editions</p>
            </div>
            <div>
              <span>02</span>
              <p>Exclusive member-only offers</p>
            </div>
          </div>
        </section>

        <section id="faq" className="support-section">
          <div className="container-shell support-grid">
            <FAQ items={faqs} />
            <Newsletter onNotify={notify} />
          </div>
        </section>
      </main>

      <Footer onSelectSale={selectSale} />
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onNotify={notify}
      />
      <Toast message={toast} onClose={closeToast} />
    </div>
  )
}
