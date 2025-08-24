export default function Contact() {
    return (
        <section id="contact" className="py-16">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
                <p className="mb-6 text-gray-600">Reach us for inquiries, membership, or consultation.</p>
                <a
                    href="mailto:info@kapilsstrength.com"
                    className="px-6 py-3 bg-pink-600 text-white rounded-lg shadow hover:bg-pink-700 transition"
                >
                    Email Us
                </a>
            </div>
        </section>
    );
}
