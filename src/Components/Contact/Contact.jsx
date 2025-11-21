/* eslint-disable react/no-unescaped-entities */
import { useState, useRef } from "react";
import emailjs from "emailjs-com";
import {
  FaEnvelope,
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";

/**
 * Debugging screenshot / reference you uploaded:
 * /mnt/data/7b32cd4e-9888-4e4a-99f4-32466a35daa1.png
 *
 * (You can open that file locally if you want to show me the exact
 * request/response screenshot from DevTools.)
 */

export default function Contact() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  // Update form state for controlled inputs (keeps UI in sync)
  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  // Main submit handler with robust logging and UI states
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Log the outgoing payload for debugging
      console.log("Submitting contact form. form element:", formRef.current);

      // Use sendForm so template fields map to the form's `name` attributes
      // Replace service/template/user ids with your own if different
      const response = await emailjs.sendForm(
        "service_5voakzf",     // your EmailJS service ID
        "template_7h4vzzf",    // your EmailJS template ID
        formRef.current,       // the <form> DOM element
        "xC-_eCu9lvHO3EWV6"    // your EmailJS public key / user id
      );

      // Debug log the whole response object so you can inspect it in DevTools
      console.log("EmailJS sendForm response:", response);

      // Most common success check: response.status === 200
      if (response && (response.status === 200 || response.status === "200")) {
        setSent(true);
        setFormData({ name: "", email: "", message: "" });
        // Keep message visible for a short time
        setTimeout(() => setSent(false), 3500);
      } else {
        // If EmailJS returns 200 but the payload contains an error, show it
        const text = response?.text || JSON.stringify(response);
        setError(`Unexpected response from Email service: ${text}`);
        console.warn("Unexpected EmailJS response:", response);
      }
    } catch (err) {
      // Log the error for debugging (Network/JS errors)
      console.error("EmailJS sendForm error:", err);

      // Extract useful message if available
      const msg =
        err?.statusText ||
        err?.text ||
        (err && err.message) ||
        "Failed to send message. Check console / EmailJS dashboard.";

      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-emerald-500">
            Contact Me
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Let's connect — project, opportunity, or a quick hello.
          </p>
        </div>

        {/* Social icons */}
        <div className="flex justify-center gap-6 mb-8">
          <a
            href="mailto:monsur286512@gmail.com"
            className="text-xl text-indigo-600 dark:text-indigo-400 hover:scale-110 transition"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://www.facebook.com/mdmonsur28"
            target="_blank"
            rel="noreferrer"
            className="text-xl text-blue-600 hover:scale-110 transition"
          >
            <FaFacebook />
          </a>
          <a
            href="https://www.linkedin.com/in/mdmonsur"
            target="_blank"
            rel="noreferrer"
            className="text-xl text-blue-700 hover:scale-110 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/monsur28"
            target="_blank"
            rel="noreferrer"
            className="text-xl text-gray-800 dark:text-gray-200 hover:scale-110 transition"
          >
            <FaGithub />
          </a>
        </div>

        {/* Form card */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 max-w-xl mx-auto"
        >
          {/* Success / error banners */}
          <div className="mb-4">
            {sent && (
              <div
                role="status"
                className="rounded-md bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-4 py-2 text-center"
              >
                ✔ Message sent successfully!
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-md bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-2 text-center"
              >
                ⚠ {error}
              </div>
            )}
          </div>

          {/* Name */}
          <div className="mb-5">
            <label htmlFor="name" className="text-sm font-medium block mb-1">
              Your Name
            </label>
            <input
              id="name"
              name="name"           // IMPORTANT: matches template variable {{name}}
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-1 w-full p-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="John Doe"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label htmlFor="email" className="text-sm font-medium block mb-1">
              Your Email
            </label>
            <input
              id="email"
              name="email"          // IMPORTANT: matches template variable {{email}}
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 w-full p-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="you@example.com"
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label htmlFor="message" className="text-sm font-medium block mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"        // IMPORTANT: matches template variable {{message}}
              value={formData.message}
              onChange={handleChange}
              rows="6"
              required
              className="mt-1 w-full p-3 rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Write your message..."
            />
          </div>

          {/* Hidden input examples (if EmailJS template expects different names)
              <input type="hidden" name="from_name" value={formData.name} />
              <input type="hidden" name="from_email" value={formData.email} />
            Keep only if your EmailJS template uses those keys.
          */}

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-emerald-500 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
              {!loading && <FaPaperPlane />}
            </button>
          </div>
        </form>

        {/* Debugging hint: show a small link to the screenshot you uploaded (for internal debugging) */}
        <div className="mt-4 text-center text-xs text-slate-400">
          Dev screenshot (if needed):{" "}
          <code className="break-all">/mnt/data/7b32cd4e-9888-4e4a-99f4-32466a35daa1.png</code>
        </div>
      </div>

      {/* Reduced motion support */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important }
        }
      `}</style>
    </section>
  );
}
