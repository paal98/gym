'use client'
import { useState } from 'react'

const WHATSAPP_NUMBER = '917424971431' // <-- Replace with your number

export default function Footer() {
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [purpose, setPurpose] = useState('')
    const [email, setEmail] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        // basic validation
        if (!name || !phone || !purpose) {
            alert('Please fill name, phone and purpose.')
            return
        }
        const text = `Contact from website:%0AName: ${name}%0APhone: ${phone}%0APurpose: ${purpose}%0AEmail: ${email || '—'}`
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
        window.open(url, '_blank')
    }

    return (
        <footer className="mt-12 bg-[#06060a] border-t border-white/6">
            <div className="container-default py-12">
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold">Kapil&apos;s Strength & Co.</h3>
                        <p className="mt-3 text-slate-400">Elite coaching & strength training. Visit us or message to book a trial.</p>
                        <div className="mt-6 text-slate-400">
                            <div>Address: Your gym address here</div>
                            <div>Phone/WhatsApp: replace in code</div>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold">Contact Us</h4>
                        <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
                            <div>
                                <label className="label">Name</label>
                                <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                            </div>
                            <div>
                                <label className="label">Phone</label>
                                <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 919876543210" />
                            </div>
                            <div>
                                <label className="label">Purpose</label>
                                <input className="input" value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Trial / Enquiry / Supplements" />
                            </div>
                            <div>
                                <label className="label">Email (optional)</label>
                                <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@mail.com" />
                            </div>

                            <div className="mt-2">
                                <button type="submit" className="btn-primary">Send to WhatsApp</button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="mt-8 text-center text-slate-400 text-sm">© {new Date().getFullYear()} Kapil&apos;s Strength & Co. — All rights reserved.</div>
            </div>
        </footer>
    )
}
