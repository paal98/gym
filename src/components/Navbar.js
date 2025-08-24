'use client'
import { useState } from 'react'

const links = [
    { href: '#about', label: 'About' },
    { href: '#programs', label: 'Programs' },
    { href: '#supplements', label: 'Supplements' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#schedule', label: 'Schedule' },
    { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <header className="fixed inset-x-0 top-5 z-50">
            <div className="container-default">
                <div className="glass px-4 py-3 flex items-center justify-between">
                    <a href="#top" className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-gold" /> {/* logo block — replace with svg */}
                        <span className="text-lg font-semibold tracking-wide">Kapil&apos;s Strength & Co.</span>
                    </a>

                    <nav className="hidden md:flex items-center gap-6">
                        {links.map(l => (
                            <a key={l.href} href={l.href} className="text-sm text-slate-200 hover:text-yellow-600 link-underline">{l.label}</a>
                        ))}
                    </nav>

                    <div className="md:hidden">
                        <button onClick={() => setOpen(!open)} className="btn-ghost rounded-xl p-2">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                        </button>
                    </div>
                </div>

                {open && (
                    <div className="mt-3 glass p-3 md:hidden">
                        <div className="grid gap-2">
                            {links.map(l => (
                                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-white/6">{l.label}</a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}
