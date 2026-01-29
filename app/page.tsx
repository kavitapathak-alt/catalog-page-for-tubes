'use client'

import { useState } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import Image from 'next/image'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

const productsData: Product[] = [
  {
    id: 1,
    name: 'Bernovate C Skin Cream',
    price: 199.99,
    image: '/images/WhatsApp Image 2026-01-28 at 13.51.29.jpeg',
  },
  {
    id: 2,
    name: 'Anovate Hemorrhoid Cream',
    price: 149.99,
    image: '/images/WhatsApp Image 2026-01-28 at 13.51.30 (1).jpeg',
  },
  {
    id: 3,
    name: 'Microbacida Water-Soluble Ointment',
    price: 129.99,
    image: '/images/WhatsApp Image 2026-01-28 at 13.51.30 (2).jpeg',
  },
  {
    id: 4,
    name: 'Skinshina Retinol & Moisture Cream',
    price: 179.99,
    image: '/images/WhatsApp Image 2026-01-28 at 13.51.30 (3).jpeg',
  },
  {
    id: 5,
    name: 'Anovate Cream 20g',
    price: 159.99,
    image: '/images/whatsapp-20image-202026-01-28-20at-2013.jpeg',
  },
]

export default function CatalogPage() {
  const [cartCount, setCartCount] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const addToCart = () => {
    setCartCount(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div>
              <h1 className="text-2xl font-bold text-primary">BeautyLine</h1>
              <p className="text-xs text-muted-foreground">Premium Products</p>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-8 items-center">
              <a href="#" className="text-sm text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#products" className="text-sm text-foreground hover:text-primary transition-colors">
                Products
              </a>
              <a href="#" className="text-sm text-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#" className="text-sm text-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </nav>

            {/* Cart Icon & Mobile Menu */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
                <ShoppingCart className="w-5 h-5 text-primary" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 pt-2 border-t border-border space-y-2">
              <a href="#" className="block px-4 py-2 text-sm hover:bg-secondary rounded-lg">
                Home
              </a>
              <a href="#products" className="block px-4 py-2 text-sm hover:bg-secondary rounded-lg">
                Products
              </a>
              <a href="#" className="block px-4 py-2 text-sm hover:bg-secondary rounded-lg">
                About
              </a>
              <a href="#" className="block px-4 py-2 text-sm hover:bg-secondary rounded-lg">
                Contact
              </a>
            </nav>
          )}
        </div>
      </header>

      

      {/* Products Grid */}
      <section id="products" className="flex-1 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-foreground">Featured Products</h3>
            <div className="mt-2 h-1 w-16 bg-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {productsData.map(product => (
              <div
                key={product.id}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
              >
                {/* Product Image */}
                <Image
                  src={product.image || '/placeholder.svg'}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Floating Add to Cart Button */}
                <button
                  onClick={addToCart}
                  className="absolute bottom-4 right-4 p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 hover:scale-110 active:scale-95 transition-all opacity-0 group-hover:opacity-100"
                  title="Add to cart"
                >
                  <ShoppingCart className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg mb-3">BeautyLine</h4>
              <p className="text-sm opacity-80">Premium beauty and skincare products for everyone.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Support</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Shipping
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Returns
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Legal</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
              <p>&copy; 2024 BeautyLine. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Instagram
                </a>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Facebook
                </a>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
