'use client'

import React from 'react'

export default function BottomNav({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-md border-t rounded-t-xl max-w-full mx-auto flex justify-around p-2">
      <button onClick={() => setActiveTab('home')} className={activeTab==='home' ? 'text-[#4A7C59] font-semibold' : ''}>Home</button>
      <button onClick={() => setActiveTab('inventory')}>Inventory</button>
      <button onClick={() => setActiveTab('shopping')}>Shopping</button>
      <button onClick={() => setActiveTab('alerts')}>Alerts</button>
    </nav>
  )
}
