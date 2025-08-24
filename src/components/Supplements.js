// // 'use client'
// // const WHATSAPP_NUMBER = '91XXXXXXXXXX' // <-- REPLACE with your number (country code+number, no +)

// // const products = [
// //     { src: '/images/supplements/creatine.webp',name: 'Whey Protein (1kg)', price: 2499, note: 'Chocolate / Vanilla' },
// //     { name: 'Creatine Monohydrate (300g)', price: 1299 },
// //     { name: 'BCAA (250g)', price: 999 },
// //     { name: 'Omega-3 (60 caps)', price: 699 },
// // ]

// // export default function Supplements() {
// //     const enquire = (p) => {
// //         const text = `Hi Kapil's Strength & Co., I'd like to order ${p.name} priced at ₹${p.price}. Please share details.`
// //         const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
// //         window.open(url, '_blank')
// //     }

// //     return (
// //         <section id="supplements" className="container-default py-16 md:py-24">
// //             <div className="flex items-end justify-between">
// //                 <h2 className="text-3xl md:text-4xl font-bold">Supplements</h2>
// //                 <span className="text-sm text-slate-400">P2P — message to order</span>
// //             </div>

// //             <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
// //                 {products.map(p => (
// //                     <div key={p.name} className="card p-6">
// //                         <h3 className="text-lg font-semibold">{p.name}</h3>
// //                         <p className="mt-1 text-slate-400">{p.note ?? '—'}</p>
// //                         <div className="mt-4 flex items-center justify-between">
// //                             <span className="text-2xl font-bold">₹{p.price}</span>
// //                             <button onClick={() => enquire(p)} className="btn-primary">WhatsApp</button>
// //                         </div>
// //                     </div>
// //                 ))}
// //             </div>
// //         </section>
// //     )
// // }

// 'use client'
// import { useState } from 'react'
// import { Info } from 'lucide-react'

// const WHATSAPP_NUMBER = '917424971431' // <-- REPLACE with your number (country code+number, no +)



// export default function Supplements() {
//     const [flipped, setFlipped] = useState({})

//     const toggleFlip = (name) => {
//         setFlipped(prev => ({ ...prev, [name]: !prev[name] }))
//     }

//     const enquire = (p) => {
//         const text = `Hi Kapil's Strength & Co., I'd like to order ${p.name} priced at ₹${p.price}. Please share details.`
//         const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
//         window.open(url, '_blank')
//     }

//     return (
//         <section id="supplements" className="container-default py-16 md:py-24">
//             <div className="flex items-end justify-between">
//                 <h2 className="text-3xl md:text-4xl font-bold">Supplements</h2>
//                 <span className="text-sm text-black">P2P — message to order</span>
//             </div>

//             <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
//                 {products.map(p => (
//                     <div
//                         key={p.name}
//                         className="relative w-full h-80 perspective"
//                     >
//                         {/* Card inner wrapper */}
//                         <div
//                             className={`relative w-full h-full transition-transform duration-[1500ms] transform-style-preserve-3d shadow-lg rounded-2xl ${flipped[p.name] ? "rotate-y-180" : ""}`}
//                             onMouseEnter={() => setFlipped(prev => ({ ...prev, [p.name]: true }))}
//                             onMouseLeave={() => setFlipped(prev => ({ ...prev, [p.name]: false }))}
//                         >
//                             {/* Front Side */}
//                             <div className="absolute inset-0 backface-hidden bg-yellow-600 rounded-3xl overflow-hidden flex flex-col">
//                                 <img
//                                     src={p.src}
//                                     alt={p.name}
//                                     className="w-full h-48 object-fill"
//                                 />
//                                 <div className="flex-1 p-4 flex flex-col justify-between">
//                                     <div className="flex items-center justify-between">
//                                         <h3 className="text-lg font-semibold">{p.name}</h3>
//                                         <button
//                                             onClick={() => toggleFlip(p.name)}
//                                             className="p-1 rounded-full hover:bg-gray-100 transition"
//                                         >
//                                             <Info size={18} />
//                                         </button>
//                                     </div>
//                                     <span className="text-2xl font-bold text-slate-800">₹{p.price}</span>
//                                 </div>
//                             </div>

//                             {/* Back Side */}
//                             <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
//                                 <p className="text-slate-600">{p.note}</p>
//                                 <button
//                                     onClick={() => enquire(p)}
//                                     className="btn-primary w-full mt-4"
//                                 >
//                                     WhatsApp
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             {/* Tailwind extras for 3D flip */}
//             <style jsx>{`
//         .perspective {
//           perspective: 1000px;
//         }
//         .transform-style-preserve-3d {
//           transform-style: preserve-3d;
//         }
//         .backface-hidden {
//           backface-visibility: hidden;
//         }
//         .rotate-y-180 {
//           transform: rotateY(180deg);
//         }
//       `}</style>
//         </section>
//     )
// }


// const products = [
//     {
//         src: '/images/supplements/multivitaminss.webp',
//         name: 'Multivitamins',
//         price: 499,
//         note: 'High-quality whey protein, available in Chocolate / Vanilla flavors.'
//     },
//     {
//         src: '/images/supplements/whey.webp',
//         name: 'Whey Protein (1kg)',
//         price: 2499,
//         note: 'High-quality whey protein, available in Chocolate / Vanilla flavors.'
//     },
//     {
//         src: '/images/supplements/creatine.webp',
//         name: 'Creatine Monohydrate (300g)',
//         price: 1299,
//         note: 'Supports strength, endurance, and faster recovery.'
//     },
//     {
//         src: '/images/supplements/bcaa.jpg',
//         name: 'BCAA (250g)',
//         price: 999,
//         note: 'Boosts muscle recovery and reduces fatigue.'
//     },
//     {
//         src: '/images/supplements/omega.png',
//         name: 'Omega-3 (60 caps)',
//         price: 699,
//         note: 'Promotes heart, brain, and joint health.'
//     },
// ]


'use client'
import Image from "next/image"

const WHATSAPP_NUMBER = '91XXXXXXXXXX' // <-- replace with your number

const products = [
    {
        src: '/images/supplements/multivitaminss.webp',
        name: 'Multivitamins',
        price: 499,
        note: 'High-quality whey protein, available in Chocolate / Vanilla flavors.'
    },
    {
        src: '/images/supplements/whey.webp',
        name: 'Whey Protein (1kg)',
        price: 2499,
        note: 'High-quality whey protein, available in Chocolate / Vanilla flavors.'
    },
    {
        src: '/images/supplements/creatine.webp',
        name: 'Creatine Monohydrate (300g)',
        price: 1299,
        note: 'Supports strength, endurance, and faster recovery.'
    },
    {
        src: '/images/supplements/bcaa.jpg',
        name: 'BCAA (250g)',
        price: 999,
        note: 'Boosts muscle recovery and reduces fatigue.'
    },
    {
        src: '/images/supplements/omega.png',
        name: 'Omega-3 (60 caps)',
        price: 699,
        note: 'Promotes heart, brain, and joint health.'
    },
]
export default function Supplements() {
    const enquire = (p) => {
        const text = `Hi Kapil's Strength & Co., I'd like to order ${p.name} priced at ₹${p.price}. Please share details.`
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
        window.open(url, '_blank')
    }

    return (
        <section id="supplements" className="container-default py-20 md:py-28">
            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Supplements</h2>
                <p className="mt-3 text-slate-500">Premium supplements — P2P ordering via WhatsApp</p>
            </div>

            <div className=" grid text-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 perspective">
                {products.map(p => (
                    <div
                        key={p.name}
                        className="group- relative
                        text-slate-500 h-80 w-full cursor-pointer [transform-style:preserve-3d] transition-transform duration-[1500ms] hover:[transform:rotateY(180deg)]"
                    >
                        {/* Front side */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl shadow-xl bg-white overflow-hidden [backface-visibility:hidden]">
                            <Image src={p.src} alt={p.name} width={200} height={200} className="object-contain h-32 w-auto" />
                            <h3 className="mt-4 text-lg font-semibold">{p.name}</h3>
                            <p className="text-slate-500">{p.note}</p>
                            <span className="mt-2 text-2xl font-bold text-gold">₹{p.price}</span>
                        </div>

                        {/* Back side */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl shadow-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                            <h3 className="text-xl font-semibold">{p.name}</h3>
                            <p className="mt-2 text-slate-300">{p.about}</p>
                            <button
                                onClick={() => enquire(p)}
                                className="mt-6 px-5 py-2.5 rounded-lg bg-gold text-slate-900 font-semibold hover:scale-105 transition-transform"
                            >
                                WhatsApp to Order
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
