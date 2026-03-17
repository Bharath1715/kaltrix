import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const services = [
  {
    title: "Cybersecurity",
    details: "Advanced protection against cyber threats.",
    features: ["VAPT", "Threat Monitoring", "Security Audits"]
  },
  {
    title: "Web Development",
    details: "We build both static and dynamic websites tailored to your business.",
    features: [
      "Static Websites (Fast & SEO friendly)",
      "Dynamic Web Applications",
      "Custom Admin Panels",
      "API Integration",
      "Modern scalable web apps",
      "React Apps", "APIs", "UI/UX"
    ]
  },
  {
    title: "Penetration Testing",
    details: "Simulate real-world attacks to identify vulnerabilities.",
    features: ["Web Testing", "API Testing", "Detailed Reports"]
  },
  {
    title: "Network Security",
    details: "Secure your infrastructure and networks.",
    features: ["Firewall Setup", "Monitoring", "Intrusion Detection"]
  }
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);
  const navigate = useNavigate();

  return (
    <div className="p-10 text-center">
      <h2 className="text-4xl font-bold mb-10">Our Services</h2>

      <div className="flex flex-wrap justify-center">
        {services.map((service, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.08 }}
            onClick={() => setActive(active === index ? null : index)}
            className="bg-white/5 p-6 m-3 rounded-xl w-72 cursor-pointer"
          >
            <h3 className="text-xl font-semibold">{service.title}</h3>

            {active === index && (
              <div className="mt-4 text-left">
                <p className="text-gray-400">{service.details}</p>

                <ul className="mt-3 text-sm list-disc pl-5">
                  {service.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/contact", { state: { service: service.title } });
                  }}
                  className="mt-4 px-5 py-2 bg-green-400 text-black rounded-full"
                >
                  Request Service
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}