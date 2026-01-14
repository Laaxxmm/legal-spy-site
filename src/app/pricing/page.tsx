"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Mail, User, Shield, Zap, FileText, MessageCircle, ArrowRight, BookOpen, Lightbulb, CreditCard, Frown, Smile } from "lucide-react";

interface PackageProps {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

const Package = ({ name, price, features, isPopular = false }: PackageProps) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <motion.div
      className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 relative ${isPopular ? 'scale-105' : ''}`}
      animate={{ x: pos.x * 0.3, y: pos.y * 0.3 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left - rect.width / 2,
          y: e.clientY - rect.top - rect.height / 2
        });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
    >
      {isPopular && (
        <div className="absolute top-0 right-0 bg-green-500 text-white text-xs px-2 py-1 rounded-bl-3xl rounded-tr-3xl">
          Popular
        </div>
      )}
      <h3 className="text-2xl font-semibold text-white mb-4">{name}</h3>
      <p className="text-lg text-gray-300 mb-4">
        <span className="text-white text-3xl font-bold">{price}</span> / month
      </p>
      <ul className="list-none space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="text-gray-300 flex items-center">
            <Check size={20} className="text-green-500 mr-2" />
            {feature}
          </li>
        ))}
      </ul>
      <button className="mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4 rounded-full hover:scale-105 transition-transform duration-300">
        Get Started
      </button>
    </motion.div>
  );
};

interface ServiceProps {
  title: string;
  description: string;
  image: string;
}

const IndividualService = ({ title, description, image }: ServiceProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="overflow-hidden rounded-2xl">
        <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
          <Image
            src={image}
            alt={title}
            width={600}
            height={400}
            className="object-cover"
          />
        </motion.div>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-white mb-4">{title}</h3>
        <p className="text-gray-300">{description}</p>
        <Link href="/contact" className="inline-block mt-4 bg-blue-600 text-white py-2 px-4 rounded-full hover:scale-105 transition-transform duration-300">
          Learn More
        </Link>
      </div>
    </motion.div>
  );
};

interface ConsultationProps {
  title: string;
  description: string;
}

const Consultation = ({ title, description }: ConsultationProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 text-white"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-4xl font-bold mb-4">{title}</h2>
      <p className="text-lg mb-6">{description}</p>
      <Link href="/contact" className="inline-block bg-white text-purple-600 py-3 px-6 rounded-full font-semibold hover:scale-105 transition-transform duration-300">
        Book a Consultation
      </Link>
    </motion.div>
  );
};

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-700 py-4">
      <button
        className="flex items-center justify-between w-full text-left text-gray-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium">{question}</span>
        <svg className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-2 text-gray-400"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const faqs = [
    {
      question: "What types of legal services do you offer?",
      answer: "We offer a wide range of legal services including business law, intellectual property, real estate law, and more."
    },
    {
      question: "How much does a consultation cost?",
      answer: "Our initial consultation is free of charge. We'll discuss your legal needs and provide you with a clear understanding of potential costs."
    },
    {
      question: "Do you offer payment plans?",
      answer: "Yes, we offer flexible payment plans to make our services accessible to everyone. Contact us to discuss your options."
    }
  ];

  return (
    <motion.div
      ref={ref}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl p-8"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-3xl font-semibold text-white mb-6">Frequently Asked Questions</h2>
      <div>
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </motion.div>
  );
};

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div className="relative h-[80vh] overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/0F172A/FFFFFF/png?text=Legal+Spy+Pricing"
        alt="Hero background"
        fill
        className="object-cover absolute z-0"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-center justify-center h-full">
        <motion.div
          ref={ref}
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] mb-4">
            Transparent Pricing for Legal Solutions
          </h1>
          <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)] mb-8">
            Find the perfect plan to meet your legal needs. No hidden fees, just clear and simple pricing.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

const PackageSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const packagesData = [
    {
      name: "Basic",
      price: "₹999",
      features: ["Initial Consultation", "Document Review", "Basic Legal Advice"]
    },
    {
      name: "Standard",
      price: "₹2499",
      features: ["Everything in Basic", "Contract Drafting", "Legal Research", "Priority Support"],
      isPopular: true
    },
    {
      name: "Premium",
      price: "₹4999",
      features: ["Everything in Standard", "Litigation Support", "Unlimited Consultations", "Dedicated Account Manager"]
    }
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-4">
            Our Pricing Packages
          </h2>
          <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">
            Choose the package that best suits your needs.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packagesData.map((pkg, index) => (
            <Package key={index} {...pkg} />
          ))}
        </div>
      </div>
    </section>
  );
};

const IndividualServicesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const servicesData = [
    {
      title: "Business Contract Review",
      description: "Ensure your contracts are legally sound and protect your business interests.",
      image: "https://placehold.co/600x400/0F172A/3B82F6/png?text=Contract+Review"
    },
    {
      title: "Intellectual Property Protection",
      description: "Protect your trademarks, patents, and copyrights with our expert legal guidance.",
      image: "https://placehold.co/600x400/0F172A/10B981/png?text=IP+Protection"
    }
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-4">
            Individual Legal Services
          </h2>
          <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">
            Get expert legal assistance for specific needs.
          </p>
        </motion.div>
        <div className="space-y-8">
          {servicesData.map((service, index) => (
            <IndividualService key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ConsultationSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const consultationData = {
    title: "Need Legal Advice?",
    description: "Book a free consultation with our expert legal team to discuss your needs and find the best solutions."
  };

  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Consultation {...consultationData} />
      </div>
    </section>
  );
};

const FAQSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FAQ />
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <HeroSection />
      <PackageSection />
      <IndividualServicesSection />
      <ConsultationSection />
      <FAQSection />
    </div>
  );
};

export default Page;