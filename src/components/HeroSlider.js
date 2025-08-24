'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

const slides = [
    { src: '/images/hero/hero1.jpg', alt: 'Gym hero 1' },
    { src: '/images/hero/hero2.jpg', alt: 'Gym hero 2' },
    { src: '/images/hero/hero3.jpg', alt: 'Gym hero 3' },
]

export default function HeroSlider() {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const id = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000)
        return () => clearInterval(id)
    }, [])

    return (
        <section id="top" className="relative h-[76vh] md:h-[80vh] overflow-hidden ">
            {slides.map((s, i) => (
                <div key={s.src} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                    <Image src={s.src} alt={s.alt} fill className="object-cover" priority={i === 0} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent"></div>
                </div>
            ))}

            <div className="relative z-20 h-full flex items-end">
                <div className="container-default pb-12">
                    <div className="max-w-xl">
                        <h1 className="text-4xl md:text-6xl font-extrabold">Strength, perfected.</h1>
                        <p className="mt-3 text-slate-300">Elite coaching, world-class equipment, and programs built around you.</p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <a href="#contact" className="btn-primary">Book Free Trial</a>
                            <a href="#programs" className="btn-ghost">Explore Programs</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* dots */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2 z-30">
                {slides.map((_, i) => (
                    <button key={i} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`}
                        className={`h-2.5 w-6 rounded-full transition ${i === index ? 'bg-gold' : 'bg-white/30 hover:bg-white/60'}`} />
                ))}
            </div>
        </section>
    )
}
