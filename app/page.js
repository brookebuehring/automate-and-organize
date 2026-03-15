'use client'

import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'
import AuthScreen from './components/AuthScreen'
import Dashboard from './components/Dashboard'
import Inventory from './components/Inventory'
import ShoppingList from './components/ShoppingList'
import Alerts from './components/Alerts'
import BottomNav from './components/BottomNav'

export default function Home() {
  const [session, setSession] = useState(null)
  const [activeTab, setActiveTab] = useState('home')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAF8]">
        <div className="text-center">
          <div className="text-5xl mb-4">🌿</div>
          <h1 className="text-2xl font-bold text-[#4A7C59]">
            Automate & Organize
          </h1>
          <p className="text-[#A8D5BA] mt-2">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return <AuthScreen />
  }

  return (
    <div className="min-h-screen bg-[#F7FAF8] pb-20">
      {activeTab === 'home' && <Dashboard session={session} setActiveTab={setActiveTab} />}
      {activeTab === 'inventory' && <Inventory session={session} />}
      {activeTab === 'shopping' && <ShoppingList session={session} />}
      {activeTab === 'alerts' && <Alerts session={session} />}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  )
}
