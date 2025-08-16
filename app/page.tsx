'use client';

import { useState, useEffect } from 'react';
import Link from "next/link";
import { motion } from 'framer-motion';
import { FiShoppingCart, FiSearch, FiUser, FiMenu, FiX, FiStar, FiArrowRight, FiChevronRight } from 'react-icons/fi';
import { NavLink, MobileNavLink } from './components/NavLink';

// Mock product data
const featuredProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 199.99,
    originalPrice: 249.99,
    image: 'headphones.jpg',
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 128,
    colors: ['#000000', '#1E40AF', '#DC2626']
  },
  {
    id: 2,
    name: 'Smart Watch Pro',
    price: 249.99,
    originalPrice: 299.99,
    image: 'watch.jpg',
    category: 'Wearables',
    rating: 4.2,
    reviewCount: 86,
    colors: ['#1F2937', '#111827', '#1E40AF']
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: 129.99,
    image: 'speaker.jpg',
    category: 'Audio',
    rating: 4.7,
    reviewCount: 215,
    colors: ['#1F2937', '#DC2626', '#1E40AF']
  },
  {
    id: 4,
    name: 'Gaming Mouse X1',
    price: 69.99,
    originalPrice: 89.99,
    image: 'mouse.jpg',
    category: 'Gaming',
    rating: 4.8,
    reviewCount: 342,
    colors: ['#000000', '#1E40AF', '#DC2626']
  },
  {
    id: 5,
    name: 'Mechanical Keyboard Pro',
    price: 149.99,
    image: 'keyboard.jpg',
    category: 'Accessories',
    rating: 4.6,
    reviewCount: 178,
    colors: ['#000000', '#1F2937', '#1E40AF']
  },
  {
    id: 6,
    name: 'Premium Laptop Backpack',
    price: 79.99,
    originalPrice: 109.99,
    image: 'backpack.jpg',
    category: 'Accessories',
    rating: 4.4,
    reviewCount: 92,
    colors: ['#1F2937', '#1E40AF', '#DC2626']
  },
];

// Categories and brands data (commented out until needed)
// const categories = ["Electronics", "Clothing", "Home", "Beauty", "Sports"];
// const brands = ["Nike", "Apple", "Samsung", "Sony", "Adidas"];
// const brandLogos = [
//   { name: 'Apple', logo: '' },
//   { name: 'Samsung', logo: 'S' },
//   { name: 'Sony', logo: 'S' },
//   { name: 'Nike', logo: 'N' },
//   { name: 'Adidas', logo: 'A' },
// ];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ShopEase
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              <NavLink href="/products">Products</NavLink>
              <NavLink href="/categories">Categories</NavLink>
              <NavLink href="/about">About</NavLink>
              <NavLink href="/contact">Contact</NavLink>
              <button className="p-2 text-gray-600 hover:text-indigo-600 transition-colors">
                <FiSearch className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-indigo-600 transition-colors relative">
                <FiUser className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-indigo-600 transition-colors relative">
                <FiShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
              </button>
            </nav>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-indigo-600 focus:outline-none"
              >
                {isMenuOpen ? (
                  <FiX className="h-6 w-6" />
                ) : (
                  <FiMenu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <MobileNavLink href="/products">Products</MobileNavLink>
              <MobileNavLink href="/categories">Categories</MobileNavLink>
              <MobileNavLink href="/about">About</MobileNavLink>
              <MobileNavLink href="/contact">Contact</MobileNavLink>
              <div className="flex items-center px-3 py-2">
                <FiSearch className="h-5 w-5 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-3 py-1 border rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
        {/* Animated background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 opacity-90"></div>
          <div className="absolute inset-0 bg-[url('https://tailwindcss.com/_next/static/media/hero-dark@90.4f399c81.jpg')] bg-cover bg-center mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-noise opacity-10"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-2 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <span className="text-sm font-medium text-white/90">🎉 New collection just dropped</span>
            </motion.div>

            <motion.h1 
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="block">Elevate Your</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-pink-300">Shopping Experience</span>
            </motion.h1>

            <motion.p 
              className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-white/90 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Discover handpicked products with exceptional quality and unbeatable prices. 
              Your perfect shopping experience starts here.
            </motion.p>

            <motion.div 
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link 
                href="/products"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-medium text-indigo-900 bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-lg hover:shadow-xl"
              >
                <span>Shop Now</span>
                <FiChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/collections"
                className="inline-flex items-center px-6 py-3.5 text-base font-medium text-white hover:text-white/90 bg-transparent border-2 border-white/30 rounded-lg hover:bg-white/10 transition-colors"
              >
                <span>View Collections</span>
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div 
              className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {[
                { value: '10K+', label: 'Happy Customers' },
                { value: '500+', label: 'Brands' },
                { value: '24/7', label: 'Support' },
                { value: '30-Day', label: 'Returns' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-white">{item.value}</div>
                  <div className="mt-1 text-sm font-medium text-white/70">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-1 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-slate-900 to-transparent"></div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2 
              className="text-3xl font-bold text-gray-900 sm:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Featured Products
            </motion.h2>
            <motion.p 
              className="mt-3 max-w-2xl mx-auto text-lg text-gray-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Discover our handpicked selection of premium products
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <motion.div 
                key={product.id}
                className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Product Image */}
                <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-100">
                  <div className="relative h-80 w-full">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                      <span className="text-gray-400 text-lg font-medium">
                        {product.name}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                      <button className="bg-white rounded-full p-3 text-gray-900 hover:bg-gray-100 transition-colors">
                        <FiSearch className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">
                      <Link href={`/products/${product.id}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.name}
                      </Link>
                    </h3>
                    <div className="flex items-center">
                      <div className="flex items-center">
                        {[0, 1, 2, 3, 4].map((rating) => (
                          <FiStar
                            key={rating}
                            className={`h-4 w-4 ${
                              rating < Math.floor(product.rating)
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                        <span className="ml-1 text-sm text-gray-500">
                          ({product.reviewCount})
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                  
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-lg font-semibold text-gray-900">
                      ${product.price.toFixed(2)}
                      {product.originalPrice && (
                        <span className="ml-2 text-sm text-gray-500 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </p>
                    
                    <div className="flex -space-x-1">
                      {product.colors.map((color, i) => (
                        <div 
                          key={i}
                          className="h-5 w-5 rounded-full border border-gray-200"
                          style={{ backgroundColor: color }}
                          title={`Color ${i + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <div className="px-5 pb-5">
                  <button className="w-full flex items-center justify-center px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors">
                    <FiShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </button>
                </div>

                {/* Sale Badge */}
                {product.originalPrice && (
                  <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    Sale
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link 
              href="/products"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              View All Products
              <FiArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-50 to-blue-50 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-indigo-100 to-blue-100 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-100 rounded-full opacity-50 blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-3xl font-bold text-gray-900 sm:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Why Choose Us
            </motion.h2>
            <motion.p 
              className="mt-3 max-w-2xl mx-auto text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              We&apos;re committed to providing the best shopping experience
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: (
                  <svg className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ),
                title: 'Free Worldwide Shipping',
                description: 'Free delivery on all orders over $50',
                color: 'indigo'
              },
              {
                icon: (
                  <svg className="h-8 w-8 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: '24/7 Customer Support',
                description: 'Dedicated support team available around the clock',
                color: 'pink'
              },
              {
                icon: (
                  <svg className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                ),
                title: '30-Day Returns',
                description: 'Hassle-free returns within 30 days',
                color: 'purple'
              },
              {
                icon: (
                  <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: 'Secure Payments',
                description: 'Your payment information is always secure',
                color: 'blue'
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="group relative bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`w-14 h-14 rounded-xl bg-${feature.color}-50 flex items-center justify-center mb-6 group-hover:bg-${feature.color}-100 transition-colors`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-indigo-100 transition-colors pointer-events-none"></div>
              </motion.div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="mt-20 bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-white/30">
            <div className="max-w-3xl mx-auto text-center">
              <svg className="h-12 w-12 text-yellow-400 mx-auto mb-6" fill="currentColor" viewBox="0 0 32 32">
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <blockquote>
                <p className="text-xl font-medium text-gray-900">
                  &quot;The quality of products and customer service is outstanding. Highly recommended for anyone looking for premium shopping experience.&quot;
                </p>
                <footer className="mt-6">
                  <p className="text-base font-medium text-gray-700">Sarah Johnson</p>
                  <p className="text-sm text-gray-500">Loyal Customer</p>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-lg text-indigo-100 max-w-2xl mx-auto mb-8">
              Get the latest updates on new products, exclusive offers, and insider tips.
            </p>
            <div className="max-w-md mx-auto">
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border-0 text-gray-900 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-white text-indigo-700 font-medium rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600 transition-colors"
                >
                  Subscribe
                </button>
              </form>
              <p className="mt-3 text-sm text-indigo-100">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center">
                <span className="text-2xl font-bold text-white">ShopEase</span>
              </div>
              <p className="mt-4 text-gray-400">
                Your one-stop shop for premium products and exceptional shopping experience.
              </p>
              <div className="flex space-x-6 mt-6">
                {['Facebook', 'Twitter', 'Instagram', 'Pinterest'].map((social) => (
                  <a key={social} href="#" className="text-gray-400 hover:text-white">
                    <span className="sr-only">{social}</span>
                    <div className="h-6 w-6">
                      <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Shop</h3>
              <ul className="mt-4 space-y-3">
                {['All Products', 'New Arrivals', 'Featured', 'Sale', 'Best Sellers'].map((item) => (
                  <li key={item}>
                    <Link href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-base text-gray-400 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Support</h3>
              <ul className="mt-4 space-y-3">
                {['Contact Us', 'FAQs', 'Shipping & Returns', 'Size Guide', 'Track Order'].map((item) => (
                  <li key={item}>
                    <Link href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-base text-gray-400 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Company</h3>
              <ul className="mt-4 space-y-3">
                {['About Us', 'Our Story', 'Careers', 'Blog', 'Press'].map((item) => (
                  <li key={item}>
                    <Link href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-base text-gray-400 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-800">
            <div className="md:flex md:items-center md:justify-between">
              <div className="flex space-x-6 md:order-2">
                {['Privacy', 'Terms', 'Sitemap'].map((item) => (
                  <Link key={item} href={`/${item.toLowerCase()}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                ))}
              </div>
              <p className="mt-8 text-sm text-gray-400 md:mt-0 md:order-1">
                &copy; {new Date().getFullYear()} ShopEase. All rights reserved.
              </p>
            </div>
            <div className="mt-8 text-xs text-gray-500">
              <p>ShopEase is a demo e-commerce website. No real transactions will be processed.</p>
              <p className="mt-2">Icons by <a href="https://heroicons.com/" className="text-indigo-400 hover:underline">Heroicons</a> and <a href="https://feathericons.com/" className="text-indigo-400 hover:underline">Feather Icons</a></p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
