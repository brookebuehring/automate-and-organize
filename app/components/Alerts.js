'use client'

import React from 'react'

export default function Alerts({ session }) {
  const alerts = [
    { id: 1, message: 'Milk is running low!', type: 'low_stock' },
    { id: 2, message: 'Eggs expire tomorrow', type: 'expiration' },
  ]

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3">Alerts</h2>
      <div className="space-y-2">
        {alerts.map((a) => (
          <div key={a.id} className="bg-white rounded-xl p-3 shadow flex items-center justify-between">
            <span>{a.message}</span>
            <span className="text-sm text-[#D94F4F]">{a.type}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
