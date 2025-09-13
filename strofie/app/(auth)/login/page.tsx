'use client'
import { AuthGate } from '@/components/AuthGate'
export default function Login() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Meld aan</h1>
      <AuthGate><p className="text-white/80">Jy is aangemeld.</p></AuthGate>
    </div>
  )
}
