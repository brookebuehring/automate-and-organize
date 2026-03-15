'use client'

import React from 'react'

export default function Dashboard({ session, setActiveTab }) {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-[#2D3B2D] mb-4">Automate & Organize</h1>
      <p className="text-sm text-[#6B8F71] mb-6">Welcome, {session?.user?.email ?? 'User'}!</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-3xl">🏠 Pantry</div>
          <div className="text-sm text-[#6B8F71]">Inventory & low-stock</div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-3xl">🛒 Shopping</div>
          <div className="text-sm text-[#6B8F71]">Auto-generated lists</div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-3xl">🔔 Alerts</div>
          <div className="text-sm text-[#6B8F71]">Low stock & expiring items</div>
        </div>
      </div>

      <div className="mt-6">
        <button className="bg-[#4A7C59] text-white px-4 py-2 rounded" onClick={() => setActiveTab('inventory')}>Go to Inventory</button>
        <button className="ml-2 bg-[#4A7C59] text-white px-4 py-2 rounded" onClick={() => setActiveTab('shopping')}>Go to Shopping List</button>
      </div>
    </div>
  )
}
