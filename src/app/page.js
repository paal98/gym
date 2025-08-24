import HeroSlider from '../components/HeroSlider'
import About from '../components/About'
import Programs from '../components/Programs'
import Supplements from '../components/Supplements'
import Gallery from '../components/Gallery'
import Schedule from '../components/Schedule'

export default function Home() {
    return (
        <>
            <HeroSlider />
            <About />
            <Programs />
            <Supplements />
            <Gallery />
            <Schedule />
            <section id="contact" className="container-default py-16 md:py-24">
                {/* Footer component handles contact form — kept for anchor */}
                <div className="text-center text-slate-400">Contact us via the form at the bottom.</div>
            </section>
        </>
    )
}
