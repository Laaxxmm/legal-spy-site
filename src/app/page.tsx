"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  Menu,
  X,
  Users,
  FileText,
  Lightbulb,
  ThumbsUp,
  MessageCircle,
  Shield,
  Zap,
} from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

function HeroSection({ title, subtitle }: HeroSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px]" />

      <div className="relative py-32 md:py-48 container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
          className="text-[clamp(3rem,10vw,8rem)] leading-[0.9] font-extrabold text-white tracking-tight mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
        >
          {title}
        </motion.h1>
        <motion.p
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.6, 0.05, -0.01, 0.9] }}
          className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 max-w-3xl mx-auto"
        >
          {subtitle}
        </motion.p>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.6, 0.05, -0.01, 0.9] }}
          className="mt-8 flex justify-center gap-4"
        >
          <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3 text-white font-medium hover:scale-105 transition-transform duration-300">
            Get Started <ArrowRight size={20} className="ml-2" />
          </Link>
          <Link href="/about" className="inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur-xl px-8 py-3 text-white font-medium hover:scale-105 transition-transform duration-300">
            Learn More
          </Link>
        </motion.div>
      </div>
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080/0a0a0a/00FFCC/png?text=Hero"
          alt="Hero background"
          fill
          className="object-cover opacity-20"
          style={{ objectPosition: "center" }}
        />
      </div>
    </div>
  );
}

interface ProblemSectionProps {}

function ProblemSection({}: ProblemSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
          className="text-center mb-16"
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-4">The Legal Challenges You Face</h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 max-w-3xl mx-auto">
            Navigating the legal landscape can be daunting. We understand the common hurdles businesses and individuals face in Bangalore.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.6, 0.05, -0.01, 0.9] }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Shield size={48} className="text-blue-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,1.75rem)] font-semibold text-white mb-2">Lack of Transparency</h3>
            <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-300">Traditional legal processes often lack clear communication, leaving you in the dark.</p>
          </motion.div>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.6, 0.05, -0.01, 0.9] }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Zap size={48} className="text-green-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,1.75rem)] font-semibold text-white mb-2">High Costs</h3>
            <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-300">Traditional legal services can be expensive, making it difficult for startups and individuals to access quality legal support.</p>
          </motion.div>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.6, 0.05, -0.01, 0.9] }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <FileText size={48} className="text-orange-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,1.75rem)] font-semibold text-white mb-2">Complex Processes</h3>
            <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-300">Legal jargon and complicated procedures can be confusing and time-consuming.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface SolutionSectionProps {}

function SolutionSection({}: SolutionSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-gray-800 to-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-center">
        <div className="sticky top-0 h-screen overflow-hidden hidden lg:block">
          <Image
            src="https://placehold.co/1920x1080/0a0a0a/3D5AFE/png?text=Solution"
            alt="Solution Image"
            fill
            className="object-cover"
            style={{ objectPosition: "center" }}
          />
        </div>
        <div className="p-12">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-4">Our Tech-Driven Legal Solutions</h2>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-6">
              Legal Spy offers a modern approach to legal services, leveraging technology to simplify processes, reduce costs, and provide greater transparency.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-4">
                <Check size={24} className="text-green-500" />
                <span className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">Transparent and predictable pricing</span>
              </li>
              <li className="flex items-center gap-4">
                <Check size={24} className="text-green-500" />
                <span className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">Easy-to-use online platform</span>
              </li>
              <li className="flex items-center gap-4">
                <Check size={24} className="text-green-500" />
                <span className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">Expert legal guidance at your fingertips</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface FeaturesSectionProps {}

function FeaturesSection({}: FeaturesSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const features = [
    {
      icon: Lightbulb,
      title: "Smart Legal Advice",
      description: "Get clear and concise legal advice tailored to your specific needs.",
    },
    {
      icon: Users,
      title: "Dedicated Legal Team",
      description: "Work with a team of experienced legal professionals dedicated to your success.",
    },
    {
      icon: ThumbsUp,
      title: "Simplified Processes",
      description: "We streamline legal processes to make them easier and more efficient for you.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
          className="text-center mb-16"
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-4">Key Features</h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 max-w-3xl mx-auto">
            Explore the features that make Legal Spy the ideal solution for your legal needs.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} icon={feature.icon} title={feature.title} description={feature.description} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
}

function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      <Icon size={48} className="text-blue-500 mb-4" />
      <h3 className="text-[clamp(1.25rem,3vw,1.75rem)] font-semibold text-white mb-2">{title}</h3>
      <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-300">{description}</p>
    </motion.div>
  );
}

interface TestimonialsSectionProps {}

function TestimonialsSection({}: TestimonialsSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const testimonials = [
    {
      name: "Priya Sharma",
      title: "Startup Founder",
      quote: "Legal Spy has been instrumental in helping us navigate the legal complexities of starting our business. Their platform is user-friendly, and their team is always available to provide expert guidance.",
      image: "https://placehold.co/200x200/0a0a0a/FFFFFF/png?text=Priya",
    },
    {
      name: "Ravi Kumar",
      title: "Small Business Owner",
      quote: "I was struggling to understand the legal requirements for my small business. Legal Spy simplified everything and helped me stay compliant. I highly recommend their services.",
      image: "https://placehold.co/200x200/0a0a0a/FFFFFF/png?text=Ravi",
    },
    {
      name: "Anjali Patel",
      title: "Individual Client",
      quote: "I needed help with a property dispute, and Legal Spy provided me with clear and effective legal advice. Their team was professional and empathetic, and I felt confident in their expertise.",
      image: "https://placehold.co/200x200/0a0a0a/FFFFFF/png?text=Anjali",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
          className="text-center mb-16"
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-4">What Our Clients Say</h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 max-w-3xl mx-auto">
            Read testimonials from our satisfied clients who have benefited from our tech-driven legal solutions.
          </p>
        </motion.div>

        <div className="overflow-x-auto">
          <motion.div
            className="flex gap-8 min-w-full"
            initial={{ x: 0 }}
            animate={{ x: [-500, 0] }}
            transition={{ duration: 20,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear", }}
          >
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: {
    name: string;
    title: string;
    quote: string;
    image: string;
  };
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 w-[350px] min-w-[350px]">
      <div className="flex items-center gap-4 mb-4">
        <Image
          src={testimonial.image}
          alt={`${testimonial.name}'s photo`}
          width={60}
          height={60}
          className="rounded-full"
        />
        <div>
          <h4 className="text-[clamp(1rem,2vw,1.25rem)] font-semibold text-white">{testimonial.name}</h4>
          <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-300">{testimonial.title}</p>
        </div>
      </div>
      <MessageCircle size={24} className="text-blue-500 mb-2" />
      <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-300 italic">{testimonial.quote}</p>
    </div>
  );
}

interface CTASectionProps {}

function CTASection({}: CTASectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-4">Ready to Simplify Your Legal Matters?</h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 max-w-3xl mx-auto mb-8">
            Get started with Legal Spy today and experience the future of legal services.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3 text-white font-medium hover:scale-105 transition-transform duration-300">
            Contact Us <ArrowRight size={20} className="ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="bg-gray-950 text-white font-inter">
      <HeroSection title="Legal Solutions, Simplified" subtitle="Your tech-driven legal partner in Bangalore." />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}