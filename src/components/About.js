export default function About() {
    return (
        <section id="about" className="container-default py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold">About Kapil&apos;s Strength & Co.</h2>
                    <p className="mt-4 text-slate-300">We are a premium strength & conditioning gym — focused on coached progress, clean facility, and measurable results.</p>
                    <ul className="mt-6 text-slate-200 grid sm:grid-cols-2 gap-2">
                        <li>• Certified coaches</li>
                        <li>• Elite equipment</li>
                        <li>• Personalized programs</li>
                        <li>• Clean, safe environment</li>
                    </ul>
                </div>
                <div className="card p-6">
                    <p className="text-slate-300">Our philosophy: consistent, progressive training. We coach technique and progress — from beginners to competitive lifters.</p>
                </div>
            </div>
        </section>
    )
}
