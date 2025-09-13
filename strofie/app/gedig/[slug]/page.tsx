import { samplePoems } from '@/lib/sampleData'
import Link from 'next/link'

export default function Page({ params }: { params: { slug: string }}) {
  const poem = samplePoems.find(p => p.slug === params.slug)
  if (!poem) return <div>Gedig nie gevind nie.</div>
  return (
    <article className="prose prose-invert max-w-none">
      <span className="text-white/70">deur </span>
      <Link href={`/digter/${poem.poet.slug}`} className="font-semibold">{poem.poet.name}</Link>
      <h1>{poem.title}</h1>
      <pre className="whitespace-pre-wrap">{poem.body}</pre>
      {poem.tags?.length ? <p className="mt-4 text-sm text-white/60">Tags: {poem.tags.join(' • ')}</p> : null}
    </article>
  )
}
