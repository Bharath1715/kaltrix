import { useLocation, useNavigate } from "react-router-dom";
import { FormEvent, useState } from "react";

export default function Contact() {
  const location = useLocation();
  const selectedService = location.state?.service || "";
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("form-name", "kaltrix-contact");

    const body = new URLSearchParams(formData as any).toString();

    // Netlify form submissions are not available in local dev server mode.
    if (import.meta.env.DEV) {
      console.warn("Local dev: skipped Netlify submission; using success fallback.");
      setShowPopup(true);
      setTimeout(() => {
        navigate("/success");
      }, 1200);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });

      if (!response.ok) {
        throw new Error(`Network response was not ok (${response.status})`);
      }

      setShowPopup(true);
      setTimeout(() => {
        navigate("/success");
      }, 1200);
    } catch (err) {
      setError("Failed to submit. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-10 text-center">

      {showPopup && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-green-500 text-black font-semibold px-5 py-3 rounded shadow-lg z-50">
          ✅ Request Sent Successfully!
        </div>
      )}

      <h2 className="text-4xl font-bold">Contact Kaltrix</h2>

      {/* CONTACT INFO */}
      <div className="mt-6 text-gray-400">
        <p>📍 Tirupur, Tamil Nadu, India</p>
        <p>📧 kaltrix@gmail.com</p>
        <p>📞 +91 XXXXX XXXXX</p>
      </div>

      {/* NETLIFY FORM */}
      <form
        name="kaltrix-contact"
        method="POST"
        action="/"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        className="mt-8 max-w-md mx-auto text-left"
      >
        <input type="hidden" name="form-name" value="kaltrix-contact" />
        <input type="hidden" name="bot-field" />

        <input name="name" placeholder="Name" className="w-full p-3 mb-3 bg-white/5 rounded" required />
        <input name="email" placeholder="Email" className="w-full p-3 mb-3 bg-white/5 rounded" required />
        <input name="service" defaultValue={selectedService} className="w-full p-3 mb-3 bg-white/5 rounded" readOnly />

        <textarea name="message" placeholder="Message" className="w-full p-3 mb-3 bg-white/5 rounded" required />

        {error && <p className="text-red-400 mb-3">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 rounded ${isSubmitting ? "bg-gray-400 text-white" : "bg-green-400 text-black"}`}
        >
          {isSubmitting ? "Sending..." : "Send Request"}
        </button>
      </form>

    </div>
  );
}
