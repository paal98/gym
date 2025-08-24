'use client'
import Image from 'next/image'
import { useState } from 'react'

const images = ['/images/gallery/g1.jpg', '/images/gallery/g2.jpg', '/images/gallery/g3.jpg', '/images/gallery/g4.jpg', '/images/gallery/g5.jpg', '/images/gallery/g6.jpg', '/images/gallery/g7.jpg', '/images/gallery/g8.jpg', '/images/gallery/g9.jpg']

export default function Gallery() {
    const [active, setActive] = useState(null)

    return (
        <section id="gallery" className="container-default py-16 md:py-24">
            <h2 className="text-3xl md:text-4xl font-bold">Gallery</h2>

            <div className="mt-8 columns-3">
                {images.map(src => (
                    <button key={src} onClick={() => setActive(src)} className="mb-4 w-full break-inside-avoid overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold">
                        <Image src={src} alt="Gym photo" width={800} height={600} className="w-full h-auto transition-transform hover:scale-105" />
                    </button>
                ))}
            </div>

            {active && (
                <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4" onClick={() => setActive(null)}>
                    <div className="max-w-4xl w-full">
                        <Image src={active} alt="Selected" width={1600} height={1200} className="rounded-xl" />
                    </div>
                </div>
            )}
        </section>
    )
}
