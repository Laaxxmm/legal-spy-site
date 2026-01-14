"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, Users, Shield, Lightbulb, BookOpen, Award, Home } from "lucide-react";

interface MissionProps {
  title: string;
  description: string;
}

const Mission: React.FC<MissionProps> = ({ title, description }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="text-3xl font-semibold text-white mb-4">{title}</h2>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
};

interface TeamMemberProps {
  name: string;
  role: string;
  imageUrl: string;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, role, imageUrl }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div className="overflow-hidden rounded-full w-32 h-32 mx-auto mb-4">
        <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
          <Image
            src={imageUrl}
            alt={name}
            width={200}
            height={200}
            className="object-cover"
          />
        </motion.div>
      </div>
      <h3 className="text-xl font-semibold text-white">{name}</h3>
      <p className="text-gray-400">{role}</p>
    </motion.div>
  );
};

interface ValueProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const Value: React.FC<ValueProps> = ({ title, description, icon }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
    >
      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-purple-600 mb-4">
        {icon}
      </div>
      <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
      <p className="text-gray-400 text-center">{description}</p>
    </motion.div>
  );
};

interface HistoryItemProps {
  year: string;
  event: string;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ year, event }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="mb-6"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
    >
      <h5 className="text-xl font-semibold text-white">{year}</h5>
      <p className="text-gray-400">{event}</p>
    </motion.div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <Image
        src="https://placehold.co/1920x1080/0F172A/FFFFFF/png?text=About+Us+Hero"
        alt="Hero background"
        fill
        className="object-cover absolute inset-0 -z-10"
      />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-extrabold text-white leading-[0.9] tracking-tight mb-4">
          About Legal Spy
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 max-w-3xl">
          We are a team of legal experts dedicated to simplifying complex legal matters using technology. Our mission is to provide accessible and efficient legal solutions for individuals and businesses in Bangalore.
        </p>
      </div>
    </section>
  );
};

const MissionSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-12 text-center">
          Our Mission
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Mission
            title="Empowering Through Knowledge"
            description="To provide clear, concise, and accessible legal information, empowering individuals and businesses to make informed decisions."
          />
          <Mission
            title="Simplifying Legal Processes"
            description="To leverage technology to streamline legal processes, making them more efficient and cost-effective for our clients."
          />
        </div>
      </div>
    </section>
  );
};

const TeamSection = () => {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-12 text-center">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <TeamMember
            name="Arjun Reddy"
            role="CEO & Founder"
            imageUrl="https://placehold.co/200x200/0F172A/FFFFFF/png?text=Arjun"
          />
          <TeamMember
            name="Priya Sharma"
            role="Legal Tech Specialist"
            imageUrl="https://placehold.co/200x200/0F172A/FFFFFF/png?text=Priya"
          />
          <TeamMember
            name="Rahul Verma"
            role="Senior Legal Counsel"
            imageUrl="https://placehold.co/200x200/0F172A/FFFFFF/png?text=Rahul"
          />
        </div>
      </div>
    </section>
  );
};

const ValuesSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-12 text-center">
          Our Core Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Value
            title="Integrity"
            description="We uphold the highest ethical standards in all our interactions."
            icon={<Shield size={32} className="text-white" />}
          />
          <Value
            title="Innovation"
            description="We embrace technology to deliver cutting-edge legal solutions."
            icon={<Lightbulb size={32} className="text-white" />}
          />
          <Value
            title="Accessibility"
            description="We strive to make legal services accessible to everyone."
            icon={<BookOpen size={32} className="text-white" />}
          />
        </div>
      </div>
    </section>
  );
};

const HistorySection = () => {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-gray-800 to-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-12 text-center">
          Our History
        </h2>
        <div className="max-w-3xl mx-auto">
          <HistoryItem year="2018" event="Legal Spy was founded with a vision to revolutionize legal services in Bangalore." />
          <HistoryItem year="2020" event="Launched our first AI-powered legal assistant, simplifying contract reviews." />
          <HistoryItem year="2022" event="Expanded our services to include intellectual property and business law." />
          <HistoryItem year="2024" event="Received the 'Innovation in Legal Tech' award." />
        </div>
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <div className="bg-gray-950 text-white font-inter">
      <HeroSection />
      <MissionSection />
      <TeamSection />
      <ValuesSection />
      <HistorySection />
    </div>
  );
};

export default Page;