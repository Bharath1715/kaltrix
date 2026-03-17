import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="px-4 md:px-6">

      {/* HERO SECTION */}
      <section className="text-center py-20 sm:py-28">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight sm:leading-snug bg-gradient-to-r from-green-400 to-cyan-400 text-transparent bg-clip-text"
        >
          Kaltrix
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-2xl sm:text-3xl"
        >
          Build Secure. Scale Smart.
        </motion.h2>

        <p className="mt-6 text-gray-400 max-w-xl mx-auto">
          We provide cutting-edge cybersecurity and software solutions to help
          businesses grow securely in the digital world.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <Link
            to="/contact"
            className="w-full sm:w-auto text-center px-8 py-3 bg-green-400 text-black rounded-full"
          >
            Get Started
          </Link>

          <Link
            to="/services"
            className="w-full sm:w-auto text-center px-8 py-3 border border-white/20 rounded-full"
          >
            View Services
          </Link>
        </div>

      </section>

      {/* TRUST SECTION */}
      <section className="text-center mt-10">
        <p className="text-gray-500">Trusted by growing businesses</p>

        <div className="flex justify-center gap-10 mt-6 text-gray-400">
          <span>Startup</span>
          <span>Enterprise</span>
          <span>Agencies</span>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="mt-20 text-center">
        <h2 className="text-4xl font-bold mb-10">Our Expertise</h2>

        <div className="flex flex-wrap justify-center">

          {[
            "Cybersecurity",
            "Web Development",
            "Penetration Testing",
            "IoT Integration"
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="bg-white/5 p-6 m-3 rounded-xl w-full max-w-xs sm:w-64"
            >
              {service}
            </motion.div>
          ))}

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mt-20 text-center">
        <h2 className="text-4xl font-bold mb-10">Why Kaltrix?</h2>

        <div className="grid gap-6 max-w-5xl mx-auto sm:grid-cols-2 md:grid-cols-3">

          <div className="bg-white/5 p-6 rounded-xl">
            🔐 <h3 className="mt-3 text-xl">Security First</h3>
            <p className="text-gray-400 mt-2">
              We prioritize security in every solution we build.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl">
            ⚡ <h3 className="mt-3 text-xl">High Performance</h3>
            <p className="text-gray-400 mt-2">
              Fast, scalable, and optimized systems.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl">
            🤝 <h3 className="mt-3 text-xl">Client Focused</h3>
            <p className="text-gray-400 mt-2">
              Tailored solutions for every business.
            </p>
          </div>

        </div>
      </section>

      {/* PRICING */}
      <section className="mt-20 text-center">
        <h2 className="text-4xl font-bold mb-10">Pricing</h2>

        <div className="flex flex-wrap justify-center">

          {[
            { name: "Basic", price: "₹9,999" },
            { name: "Pro", price: "₹24,999" },
            { name: "Enterprise", price: "Custom" }
          ].map((plan, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="bg-white/5 p-6 m-3 rounded-xl w-full max-w-sm sm:w-64"
            >
              <h3 className="text-xl">{plan.name}</h3>
              <p className="text-2xl mt-3 text-green-400">{plan.price}</p>

              <Link
                to="/contact"
                className="mt-4 inline-block w-full text-center px-5 py-2 bg-green-400 text-black rounded-full"
              >
                Choose Plan
              </Link>
            </motion.div>
          ))}

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mt-20 text-center">
        <h2 className="text-4xl font-bold mb-10">What Clients Say</h2>

        <div className="flex flex-wrap justify-center">

          {[
            "Kaltrix secured our entire infrastructure!",
            "Highly professional development team 🔥",
            "Best cybersecurity partner we’ve worked with"
          ].map((text, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 p-6 m-3 rounded-xl w-full max-w-sm sm:w-72"
            >
              <p className="text-gray-300">"{text}"</p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mt-20 text-center pb-20">
        <h2 className="text-4xl font-bold">
          Ready to Secure Your Business?
        </h2>

        <Link
          to="/contact"
          className="mt-6 inline-block px-10 py-4 bg-green-400 text-black rounded-full text-lg"
        >
          Contact Us Now
        </Link>
      </section>

    </div>
  );
}
