'use client'
import { useState } from 'react'
import { AuthGate } from '@/components/AuthGate'

export default function DienIn() {
  const [form, setForm] = useState({ title:'', poet:'', body:'', year:'', tags:'', license:'original' })
  const [status, setStatus] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('Laai...')
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Kon nie indien nie')
      setStatus('Dankie! Jou gedig is in die keur-ry. ID: ' + json.id)
      setForm({ title:'', poet:'', body:'', year:'', tags:'', license:'original' })
    } catch (e:any) { setStatus('Fout: ' + e.message) }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dien ’n gedig in</h1>
      <AuthGate>
        <form onSubmit={onSubmit} className="space-y-4 card">
          <input className="w-full p-3 rounded bg-white/10 border border-white/10" placeholder="Titel"
            value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
          <input className="w-full p-3 rounded bg-white/10 border border-white/10" placeholder="Digter"
            value={form.poet} onChange={e=>setForm({...form,poet:e.target.value})}/>
          <textarea className="w-full p-3 rounded bg-white/10 border border-white/10 min-h-[160px]" placeholder="Gedig (teks)"
            value={form.body} onChange={e=>setForm({...form,body:e.target.value})}/>
          <div className="grid grid-cols-2 gap-3">
            <input className="p-3 rounded bg-white/10 border border-white/10" placeholder="Jaar (opsioneel)"
              value={form.year} onChange={e=>setForm({...form,year:e.target.value})}/>
            <input className="p-3 rounded bg-white/10 border border-white/10" placeholder="Tags (kommas)"
              value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})}/>
          </div>
          <label className="block text-sm text-white/70">
            Lisensie:
            <select className="ml-2 bg-white/10 border border-white/10 p-2 rounded"
              value={form.license} onChange={e=>setForm({...form,license:e.target.value as any})}>
              <option value="original">Oorspronklike werk (ek is die skrywer)</option>
              <option value="cc">Creative Commons (met skakel)</option>
              <option value="excerpt">Uittreksel met bron</option>
            </select>
          </label>
          <button className="px-4 py-2 rounded bg-[var(--brand-blue)]">Indien</button>
          {status && <p className="text-green-400">{status}</p>}
        </form>
      </AuthGate>
      <p className="text-sm text-white/60">Nota: Handhaaf kopiereg. Geen ongeoorloofde volle tekste van beskermde werke nie.</p>
    </div>
  )
}
