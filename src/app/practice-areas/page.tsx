"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Briefcase,
  Award,
  PenTool,
  Book,
  BookOpen,
  Lightbulb,
  Users,
  FileText,
  User,
} from "lucide-react";

interface Area {
  id: number;
  title: string;
  description: string;
  image: string;
}

const areaData: Area[] = [
  {
    id: 1,
    title: "Property Law",
    description:
      "Navigating the complexities of property law with ease. We assist with property disputes, transactions, and due diligence.",
    image: "https://placehold.co/600x400/0F172A/6366F1/png?text=Property+Law",
  },
  {
    id: 2,
    title: "Business Contracts",
    description:
      "Drafting, reviewing, and negotiating business contracts to protect your interests. We ensure clarity and compliance.",
    image: "https://placehold.co/600x400/0F172A/6366F1/png?text=Business+Contracts",
  },
  {
    id: 3,
    title: "Intellectual Property",
    description:
      "Protecting your innovations and creations. We offer services in trademark registration, copyright, and patent law.",
    image: "https://placehold.co/600x400/0F172A/6366F1/png?text=Intellectual+Property",
  },
  {
    id: 4,
    title: "Criminal Law",
    description:
      "Protecting your innovations and creations. We offer services in trademark registration, copyright, and patent law.",
    image: "https://placehold.co/600x400/0F172A/6366F1/png?text=Criminal+Law",
  },
  {
    id: 5,
    title: "Family Law",
    description:
      "Protecting your innovations and creations. We offer services in trademark registration, copyright, and patent law.",
    image: "https://placehold.co/600x400/0F172A/6366F1/png?text=Family+Law",
  },
  {
    id: 6,
    title: "Cyber Law",
    description:
      "Protecting your innovations and creations. We offer services in trademark registration, copyright, and patent law.",
    image: "https://placehold.co/600x400/0F172A/6366F1/png?text=Cyber+Law",
  },
];

interface Expert {
  id: number;
  name: string;
  title: string;
  image: string;
}

const expertData: Expert[] = [
  {
    id: 1,
    name: "Adv. Rajesh Sharma",
    title: "Senior Partner",
    image: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=Rajesh",
  },
  {
    id: 2,
    name: "Adv. Priya Patel",
    title: "Managing Partner",
    image: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=Priya",
  },
  {
    id: 3,
    name: "Adv. Amit Verma",
    title: "Associate",
    image: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=Amit",
  },
];

const HeroSection = () => {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-br from-purple-900 to-blue-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight mb-4">
          Practice Areas
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-8">
          Explore our areas of expertise. Legal Spy provides comprehensive legal solutions tailored to your needs.
        </p>
      </div>
      <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      <Image
        src="https://placehold.co/1920x1080/0F172A/6366F1/png?text=Practice+Areas"
        alt="Practice Areas Background"
        fill
        className="object-cover absolute inset-0 -z-10"
      />
    </section>
  );
};

interface AreaListProps {
  areas: Area[];
}

const AreaList: React.FC<AreaListProps> = ({ areas }) => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-12">
          Our Practice Areas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area) => (
            <AreaCard key={area.id} area={area} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface AreaCardProps {
  area: Area;
}

const AreaCard: React.FC<AreaCardProps> = ({ area }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300"
      animate={{ x: pos.x * 0.05, y: pos.y * 0.05 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left - rect.width / 2,
          y: e.clientY - rect.top - rect.height / 2,
        });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
    >
      <div className="overflow-hidden rounded-2xl mb-4">
        <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
          <Image
            src={area.image}
            alt={area.title}
            width={600}
            height={400}
            className="object-cover"
          />
        </motion.div>
      </div>
      <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">
        {area.title}
      </h3>
      <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-400">
        {area.description}
      </p>
    </motion.div>
  );
};

const CaseStudiesSection = () => {
  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-12">
          Successful Case Studies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">
              Property Dispute Resolution
            </h3>
            <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-400 mb-4">
              Successfully resolved a complex property dispute for a client, securing their ownership rights.
            </p>
            <Link href="#" className="text-blue-500 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2">
              Learn More <ChevronRight size={20} />
            </Link>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">
              Business Contract Negotiation
            </h3>
            <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-400 mb-4">
              Negotiated a favorable business contract for a startup, ensuring their long-term success.
            </p>
            <Link href="#" className="text-blue-500 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2">
              Learn More <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ExpertProfilesProps {
  experts: Expert[];
}

const ExpertProfiles: React.FC<ExpertProfilesProps> = ({ experts }) => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-12">
          Our Legal Experts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experts.map((expert) => (
            <ExpertCard key={expert.id} expert={expert} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ExpertCardProps {
  expert: Expert;
}

const ExpertCard: React.FC<ExpertCardProps> = ({ expert }) => {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 text-center">
      <div className="overflow-hidden rounded-full w-32 h-32 mx-auto mb-4">
        <Image
          src={expert.image}
          alt={expert.name}
          width={200}
          height={200}
          className="object-cover"
        />
      </div>
      <h3 className="text-[clamp(1.125rem,2.5vw,1.75rem)] font-semibold text-white mb-1">
        {expert.name}
      </h3>
      <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-400">
        {expert.title}
      </p>
    </div>
  );
};

const Page = () => {
  return (
    <div className="bg-black text-white">
      <HeroSection />
      <AreaList areas={areaData} />
      <CaseStudiesSection />
      <ExpertProfiles experts={expertData} />
    </div>
  );
};

export default Page;