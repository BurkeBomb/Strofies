'use client'
import { ReactNode, useEffect, useState } from 'react'
import { auth, provider } from '@/lib/firebaseClient'
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'

export function AuthGate({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  useEffect(()=> onAuthStateChanged(auth,(u)=>{ setUser(u); setLoading(false) }),[])
  if (loading) return <div className="text-white/70">Laai gebruiker...</div>
  if (!user) return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-2">Meld aan om in te dien</h2>
      <p className="text-white/70 mb-4">Gebruik Google aanmelding (kan later uitgebrei word).</p>
      <button onClick={()=>signInWithPopup(auth, provider)} className="px-4 py-2 rounded bg-[var(--brand-blue)]">Meld aan</button>
    </div>
  )
  return (
    <div className="space-y-2">
      <div className="text-sm text-white/60">
        Aangemeld as <span className="text-white">{user.email}</span>
        <button onClick={()=>signOut(auth)} className="underline ml-2">Teken uit</button>
      </div>
      {children}
    </div>
  )
}
