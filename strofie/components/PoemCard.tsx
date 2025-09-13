import Link from 'next/link'
import type { Poem } from '@/lib/types'

export function PoemCard({ poem }: { poem: Poem }) {
  return (
    <Link href={`/gedig/${poem.slug}`} className="card hover:bg-white/10">
      <h3 className="text-xl font-semibold">{poem.title}</h3>
      <p className="text-white/70">deur {poem.poet.name}</p>
      <p className="mt-2 line-clamp-4 text-white/80 whitespace-pre-line">{poem.body}</p>
      <div className="mt-3 text-xs text-white/60">{poem.tags.join(' • ')}</div>
    </Link>
  )
}
