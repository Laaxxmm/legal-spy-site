"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Zap,
  Shield,
  FileText,
  Monitor,
  Briefcase,
  Lightbulb,
  Users,
  DollarSign,
  List,
  ArrowRight,
} from "lucide-react";

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.FC<{ size?: number; className?: string; strokeWidth?: number }>;
  details: string[];
  price: string;
}

const servicesData: Service[] = [
  {
    id: 1,
    title: "Property Law",
    description: "Expert legal assistance for property-related matters.",
    icon: Shield as any,
    details: [
      "Property disputes resolution",
      "Title verification",
      "Real estate transactions",
    ],
    price: "$500",
  },
  {
    id: 2,
    title: "Business Contracts",
    description: "Drafting and review of business contracts.",
    icon: FileText,
    details: [
      "Contract drafting",
      "Contract review",
      "Negotiation support",
    ],
    price: "$750",
  },
  {
    id: 3,
    title: "Intellectual Property",
    description: "Protecting your intellectual property rights.",
    icon: Lightbulb,
    details: [
      "Trademark registration",
      "Copyright protection",
      "Patent assistance",
    ],
    price: "$1000",
  },
  {
    id: 4,
    title: "Startup Legal Advice",
    description: "Legal guidance for startups.",
    icon: Briefcase,
    details: [
      "Company formation",
      "Funding agreements",
      "Compliance advice",
    ],
    price: "$600",
  },
  {
    id: 5,
    title: "Data Protection",
    description: "Ensuring compliance with data protection laws.",
    icon: Shield,
    details: [
      "GDPR compliance",
      "Data breach response",
      "Privacy policy drafting",
    ],
    price: "$800",
  },
  {
    id: 6,
    title: "Technology Law",
    description: "Legal support for technology companies.",
    icon: Monitor,
    details: [
      "Software licensing",
      "E-commerce law",
      "Cybersecurity advice",
    ],
    price: "$900",
  },
];

interface ServiceListProps {
  onServiceSelect: (serviceId: number) => void;
}

const ServiceList: React.FC<ServiceListProps> = ({ onServiceSelect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={containerRef}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {servicesData.map((service) => (
        <motion.div
          key={service.id}
          variants={itemVariants}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300 cursor-pointer"
          onClick={() => onServiceSelect(service.id)}
        >
          <service.icon size={32} className="text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
          <p className="text-gray-400">{service.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

interface ServiceDetailsProps {
  service: Service | undefined;
}

const ServiceDetails: React.FC<ServiceDetailsProps> = ({ service }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      ref={containerRef}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {service ? (
        <>
          <h2 className="text-3xl font-bold text-white mb-4">{service.title}</h2>
          <p className="text-gray-300 mb-6">{service.description}</p>
          <h4 className="text-xl font-semibold text-blue-400 mb-2">Key Features:</h4>
          <ul className="list-disc list-inside text-gray-400 mb-6">
            {service.details.map((detail, index) => (
              <li key={index}>{detail}</li>
            ))}
          </ul>
          <div className="flex items-center justify-between">
            <span className="text-lg text-white">Price: {service.price}</span>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300">
              Get Started
            </button>
          </div>
        </>
      ) : (
        <p className="text-gray-400">Select a service to view details.</p>
      )}
    </motion.div>
  );
};

const TechnologySection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      ref={containerRef}
      className="py-24 md:py-32 bg-gradient-to-br from-purple-900 to-blue-900"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8">
          Our Technology
        </h2>
        <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)] mb-12">
          We leverage cutting-edge technology to provide efficient and effective legal
          solutions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
            <Zap size={48} className="text-blue-500 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-white mb-2 text-center">
              AI-Powered Legal Research
            </h3>
            <p className="text-gray-400 text-center">
              Quickly access relevant legal information with our AI-driven research tools.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
            <Users size={48} className="text-blue-500 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-white mb-2 text-center">
              Secure Client Portal
            </h3>
            <p className="text-gray-400 text-center">
              Collaborate with our legal team through our secure and user-friendly client
              portal.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
            <Monitor size={48} className="text-blue-500 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-white mb-2 text-center">
              Automated Document Generation
            </h3>
            <p className="text-gray-400 text-center">
              Generate legal documents quickly and accurately with our automated tools.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const PricingSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      ref={containerRef}
      className="py-24 md:py-32"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8">
          Pricing
        </h2>
        <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)] mb-12">
          Transparent and competitive pricing for our legal services.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-2 text-center">
              Basic Plan
            </h3>
            <p className="text-gray-400 text-center mb-4">
              Ideal for individuals and small businesses.
            </p>
            <div className="text-center">
              <DollarSign size={32} className="text-green-500 mx-auto mb-2" />
              <span className="text-3xl font-bold text-white">$499</span>
              <span className="text-gray-400">/month</span>
            </div>
            <ul className="list-disc list-inside text-gray-400 mt-4">
              <li>Limited legal consultations</li>
              <li>Document review</li>
              <li>Basic legal advice</li>
            </ul>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-2 text-center">
              Standard Plan
            </h3>
            <p className="text-gray-400 text-center mb-4">
              Comprehensive legal support for growing businesses.
            </p>
            <div className="text-center">
              <DollarSign size={32} className="text-green-500 mx-auto mb-2" />
              <span className="text-3xl font-bold text-white">$999</span>
              <span className="text-gray-400">/month</span>
            </div>
            <ul className="list-disc list-inside text-gray-400 mt-4">
              <li>Unlimited legal consultations</li>
              <li>Contract drafting and review</li>
              <li>Intellectual property advice</li>
            </ul>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-2 text-center">
              Premium Plan
            </h3>
            <p className="text-gray-400 text-center mb-4">
              Dedicated legal team for enterprise-level support.
            </p>
            <div className="text-center">
              <DollarSign size={32} className="text-green-500 mx-auto mb-2" />
              <span className="text-3xl font-bold text-white">$1999</span>
              <span className="text-gray-400">/month</span>
            </div>
            <ul className="list-disc list-inside text-gray-400 mt-4">
              <li>Dedicated legal team</li>
              <li>Priority support</li>
              <li>Custom legal solutions</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      ref={containerRef}
      className="relative py-24 md:py-32 min-h-[60vh] flex items-center justify-center overflow-hidden"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <Image
        src="https://placehold.co/1920x1080/0a0a0a/00FFCC/png?text=Hero"
        alt="Hero background"
        fill
        className="object-cover absolute inset-0 -z-10"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl -z-1" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold text-white leading-[0.9] mb-4">
          Legal Solutions Simplified
        </h1>
        <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)] mb-8">
          Your trusted partner for accessible and tech-driven legal solutions in Bangalore.
        </p>
        <Link
          href="/contact"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-300 inline-block"
        >
          Get a Free Consultation
        </Link>
      </div>
    </motion.div>
  );
};

const Page = () => {
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);

  const selectedService = servicesData.find(
    (service) => service.id === selectedServiceId
  );

  const handleServiceSelect = (serviceId: number) => {
    setSelectedServiceId(serviceId);
  };

  return (
    <div className="bg-black text-white font-inter">
      <HeroSection />

      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8 text-center">
            Our Services
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ServiceList onServiceSelect={handleServiceSelect} />
            <ServiceDetails service={selectedService} />
          </div>
        </div>
      </section>

      <TechnologySection />
      <PricingSection />
    </div>
  );
};

export default Page;
