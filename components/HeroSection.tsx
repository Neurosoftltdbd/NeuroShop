import React from 'react'

export default function HeroSection() {
  return (
    <div className="w-full flex items-center justify-center">
        <section className="max-w-7xl mx-auto flex flex-col items-center justify-center py-20 px-4">
            <h1 className="text-7xl font-bold mb-4 text-gray-900 dark:text-gray-100">Welcome to NeuroShop</h1>
            <p className="text-md text-gray-900 dark:text-gray-400">Discover the best products for your health and wellness needs. We have everything you need to stay healthy and happy.</p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded mt-8">Shop Now</button>
            <i className='bi bi-arrow-down p-2 text-xl font-bold animate-bounce'></i>
        </section>
    </div>
  )
}
