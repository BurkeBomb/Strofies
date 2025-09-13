import Link from 'next/link'

export function Header() {
  return (
    <header className="border-b border-white/10 bg-black/20">
      <div className="container flex items-center gap-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo-strofie.svg" alt="Strofie" className="h-7 w-7" />
          <span className="font-bold">Strofie</span>
        </Link>
        <nav className="ml-auto flex gap-4 text-sm">
          <Link href="/ontdek">Ontdek</Link>
          <Link href="/dien-in">Dien in</Link>
          <Link href="/(auth)/login">Meld aan</Link>
        </nav>
      </div>
    </header>
  )
}
