'use client'

import React from 'react'

export default function ShoppingList({ session }) {
  const items = [
    { id: 1, name: 'Milk', quantity: 1, purchased: false },
    { id: 2, name: 'Eggs', quantity: 12, purchased: true },
  ]

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3">Smart Shopping List</h2>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.id} className="flex justify-between items-center bg-white rounded-xl p-3 shadow">
            <span>{it.name} x{it.quantity}</span>
            <span className={it.purchased ? 'text-green-600' : 'text-gray-800'}>
              {it.purchased ? 'Purchased' : 'Needed'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
