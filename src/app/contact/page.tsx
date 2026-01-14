"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Mail, User, Phone, MapPin } from "lucide-react";

interface ContactFormProps { }

const ContactForm: React.FC<ContactFormProps> = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    // Simulate a successful submission
    setIsSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");

    // Reset the submission state after a delay
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
        Send us a message
      </h2>
      {isSubmitted ? (
        <div className="text-green-500 mb-4">
          <Check className="inline-block mr-2" size={20} />
          Thank you for your message! We'll get back to you soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-white text-sm font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-50/20 text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-white text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-50/20 text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-white text-sm font-bold mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-50/20 text-white resize-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors duration-300"
          >
            Send
          </button>
        </form>
      )}
    </motion.div>
  );
};

interface ContactInfoProps { }

const ContactInfo: React.FC<ContactInfoProps> = () => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
        Contact Information
      </h2>
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <Mail size={24} className="text-blue-400" />
          <a href="mailto:info@legalspy.com" className="text-white hover:text-blue-400 transition-colors duration-300">
            info@legalspy.com
          </a>
        </div>
        <div className="flex items-center space-x-3">
          <Phone size={24} className="text-blue-400" />
          <a href="tel:+919876543210" className="text-white hover:text-blue-400 transition-colors duration-300">
            +91 98765 43210
          </a>
        </div>
        <div className="flex items-start space-x-3">
          <MapPin size={24} className="text-blue-400 mt-1" />
          <p className="text-white">
            123 Legal Street, Bangalore, India
          </p>
        </div>
      </div>
    </motion.div>
  );
};

interface ContactMapProps { }

const ContactMap: React.FC<ContactMapProps> = () => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.490494946688!2d77.63093927479014!3d12.94312248734024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15b63b3628c7%3A0x4b74632599091822!2sBangalore%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1701947763808!5m2!1sen!2sin"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Legal Spy Location"
      ></iframe>
    </motion.div>
  );
};

interface PageProps { }

const Page: React.FC<PageProps> = () => {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 min-h-screen py-24 md:py-32">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px]" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold text-white leading-[0.9] tracking-tight mb-4">
            Contact Legal Spy
          </h1>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
            We're here to help. Reach out to us for any legal inquiries or assistance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ContactForm />
          <ContactInfo />
          <ContactMap />
        </div>
      </div>
    </div>
  );
};

export default Page;