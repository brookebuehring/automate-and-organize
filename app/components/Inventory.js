'use client'

import React from 'react'

export default function Inventory({ session }) {
  // Placeholder data; you’ll replace with real DB calls later
  const items = [
    { id: 1, name: 'Whole Milk', category: 'Dairy', location: 'Fridge', quantity: 2, expiration: '2026-03-25', low: true },
    { id: 2, name: 'Eggs', category: 'Produce', location: 'Fridge', quantity: 12, expiration: '2026-04-01', low: false },
  ]

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3">Pantry / Inventory</h2>
      <div className="grid gap-3">
        {items.map((it) => (
          <div key={it.id} className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
            <div>
              <strong>{it.name}</strong> <span className="text-xs text-[#6B8F71]">({it.location})</span>
              <div className="text-sm text-[#6B8F71]">{it.category} • {it.quantity} {it.quantity > 1 ? 'units' : 'unit'} • Exp {it.expiration}</div>
            </div>
            <span className={it.low ? 'text-red-500 font-semibold' : 'text-green-600'}>
              {it.low ? 'LOW' : 'OK'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
