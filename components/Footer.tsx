import React from 'react'

export default function Footer() {
  return (
    <footer className="w-full py-4 bg-linear-to-r from-green-400 to-blue-500 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto text-center text-white">
            <p>©{new Date().getFullYear()} NeuroShop. All rights reserved.</p>
        </div>
    </footer>
  )
}
