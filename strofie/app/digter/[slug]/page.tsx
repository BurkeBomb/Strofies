import { samplePoets, samplePoems } from '@/lib/sampleData'
import Link from 'next/link'

export default function Page({ params }: { params: { slug: string }}) {
  const poet = samplePoets.find(p => p.slug === params.slug)
  if (!poet) return <div>Digter nie gevind nie.</div>
  const poems = samplePoems.filter(pm => pm.poet.slug === poet.slug)
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{poet.name}</h1>
      <p className="text-white/80">{poet.bio}</p>
      <h2 className="text-2xl font-semibold mt-6">Gedigte</h2>
      <ul className="list-disc pl-5">
        {poems.map(p => (<li key={p.id}><Link href={`/gedig/${p.slug}`}>{p.title}</Link></li>))}
      </ul>
    </div>
  )
}
