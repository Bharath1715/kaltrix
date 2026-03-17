export default function About() {
  return (
    <div className="p-10 text-center">

      <h2 className="text-4xl font-bold">About Kaltrix</h2>

      <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-relaxed">
        Kaltrix is a next-generation cybersecurity and software development company
        focused on delivering secure, scalable, and high-performance digital solutions.
        We help startups, enterprises, and organizations protect their systems,
        build powerful applications, and scale their infrastructure with confidence.
      </p>

      <div className="mt-12 grid md:grid-cols-3 gap-6">

        <div className="bg-white/5 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-green-400">Our Mission</h3>
          <p className="mt-3 text-gray-400">
            To secure and empower businesses through advanced technology and cybersecurity.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-cyan-400">Our Vision</h3>
          <p className="mt-3 text-gray-400">
            To become a global leader in cybersecurity and digital transformation.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-purple-400">Why Choose Us</h3>
          <p className="mt-3 text-gray-400">
            Cutting-edge technology, security-first mindset, and client-focused solutions.
          </p>
        </div>

      </div>

    </div>
  );
}