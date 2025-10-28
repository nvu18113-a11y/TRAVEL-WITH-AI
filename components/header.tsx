"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-green-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="font-bold text-xl text-gray-900">TravelWithAI</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="#destinations" className="text-gray-700 hover:text-green-600 transition">
              Địa điểm
            </Link>
            <Link href="#testimonials" className="text-gray-700 hover:text-green-600 transition">
              Đánh giá
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-green-600 transition">
              Liên hệ
            </Link>
          </div>

          {/* CTA Button */}
          <button className="hidden md:block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition font-medium">
            Bắt đầu
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <Link href="#destinations" className="block text-gray-700 hover:text-green-600">
              Địa điểm
            </Link>
            <Link href="#testimonials" className="block text-gray-700 hover:text-green-600">
              Đánh giá
            </Link>
            <Link href="#contact" className="block text-gray-700 hover:text-green-600">
              Liên hệ
            </Link>
            <button className="w-full bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition font-medium">
              Bắt đầu
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
