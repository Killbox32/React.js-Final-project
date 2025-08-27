import React, { useState } from "react";
import { FaTelegramPlane, FaFacebookF, FaTiktok, FaEnvelope } from "react-icons/fa";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`✅ Message Sent!\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`);
    setForm({ name: "", email: "", message: "" });
  };

  const contacts = [
    {
      name: "Telegram",
      icon: <FaTelegramPlane size={22} />,
      link: "https://t.me/yourusername",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      name: "Facebook",
      icon: <FaFacebookF size={22} />,
      link: "https://facebook.com/yourusername",
      color: "bg-blue-700 hover:bg-blue-800",
    },
    {
      name: "TikTok",
      icon: <FaTiktok size={22} />,
      link: "https://www.tiktok.com/@yourusername",
      color: "bg-black hover:bg-gray-900",
    },
    {
      name: "Email",
      icon: <FaEnvelope size={22} />,
      link: "mailto:youremail@example.com",
      color: "bg-red-500 hover:bg-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center px-6 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Contact Us</h1>
        <p className="text-gray-600 text-lg">
          Reach out to us through your favorite platform or send us a message
        </p>
      </div>

      {/* Contact Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl mb-16">
        {contacts.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex flex-col items-center justify-center p-6 rounded-2xl text-white shadow-lg transform hover:-translate-y-2 transition-all duration-300 ${item.color}`}
          >
            <div className="mb-3">{item.icon}</div>
            <span className="text-lg font-medium">{item.name}</span>
          </a>
        ))}
      </div>

      {/* Contact Form */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Send a Message</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:outline-none"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:outline-none"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-gray-900 text-white py-3 rounded-xl hover:bg-gray-800 transition font-medium shadow-md"
          >
            ✉️ Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
