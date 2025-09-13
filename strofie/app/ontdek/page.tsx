'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { samplePoems } from '@/lib/sampleData'

export default function Ontdek() {
  const [q, setQ] = useState('')
  const poems = useMemo(() => {
    const n = q.toLowerCase()
    return samplePoems.filter(p =>
      p.title.toLowerCase().includes(n) ||
      p.body.toLowerCase().includes(n) ||
      p.tags.some(t => t.toLowerCase().includes(n)) ||
      p.poet.name.toLowerCase().includes(n)
    )
  }, [q])

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Ontdek</h1>
      <input
        placeholder="Soek titel, digter, tema..."
        className="w-full p-3 rounded-md bg-white/10 border border-white/10"
        value={q}
        onChange={e => setQ(e.target.value)}
      />
      <p className="text-sm text-white/60">Saaddata — koppel Firestore/Algolia vir live soek.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {poems.map(p => (
          <Link key={p.id} href={`/gedig/${p.slug}`} className="card hover:bg-white/10">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-white/70">deur {p.poet.name}</p>
            <p className="line-clamp-3 text-white/80 mt-2 whitespace-pre-line">{p.body}</p>
            <div className="mt-3 text-xs text-white/60">{p.tags.join(' • ')}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
