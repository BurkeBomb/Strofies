import Link from 'next/link'
import { samplePoems } from '@/lib/sampleData'
import { PoemCard } from '@/components/PoemCard'

export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Strofie</h1>
      <p className="text-lg text-white/80">Die slim, skoon tuiste vir Afrikaanse poësie.</p>
      <div className="flex gap-3">
        <Link href="/ontdek" className="card">Ontdek gedigte</Link>
        <Link href="/dien-in" className="card">Dien ’n gedig in</Link>
      </div>
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Vars voorbeeldgedigte</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {samplePoems.slice(0,4).map(p => (<PoemCard key={p.id} poem={p} />))}
        </div>
      </section>
    </div>
  )
}
