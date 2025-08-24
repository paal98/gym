const programs = [
    { title: 'Strength Training', desc: 'Structured progressive overload programs tailored to you.' },
    { title: 'Functional Conditioning', desc: 'High-quality conditioning sessions to build work capacity.' },
    { title: '1:1 Personal Training', desc: 'Personal coaching to hit your specific goals.' },
    { title: 'Nutrition Guidance', desc: 'Simple, evidence-based nutrition coaching.' },
]

export default function Programs() {
    return (
        <section id="programs" className="container-default py-16 md:py-24">
            <h2 className="text-3xl md:text-4xl font-bold">Programs</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-6">
                {programs.map(p => (
                    <div key={p.title} className="card p-6 hover:translate-y-[-4px] transition">
                        <h3 className="text-xl font-semibold">{p.title}</h3>
                        <p className="mt-2 text-slate-300">{p.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
