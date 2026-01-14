"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, X, ChevronRight, User, Users, Mail, Phone, MapPin, Globe, Star, Zap, Activity, BarChart, PieChart, Shield, Lock, Unlock, Eye, Search, Home, Settings, FileText, Play, Pause, Calendar, Clock, CreditCard, DollarSign, ShoppingCart, Tag, Filter, Grid, List, Layout, Box, Layers, Monitor, Smartphone, Briefcase, Award, PenTool, Book, BookOpen, GraduationCap, Lightbulb, Heart, ThumbsUp, Smile, Frown, MessageCircle, Share2 } from "lucide-react";

interface CaseStudy {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  clientQuote: string;
  clientName: string;
  results: string;
}

const caseStudiesData: CaseStudy[] = [
  {
    id: 1,
    title: "Startup Legal Guidance",
    description: "Assisted a tech startup with incorporation, contracts, and IP protection.",
    imageUrl: "https://placehold.co/600x400/6366F1/FFFFFF/png?text=Startup+Guidance",
    clientQuote: "Legal Spy helped us navigate the complex legal landscape with ease.",
    clientName: "John Doe, CEO",
    results: "Successfully launched the startup with a solid legal foundation."
  },
  {
    id: 2,
    title: "Property Dispute Resolution",
    description: "Resolved a complex property dispute through negotiation and mediation.",
    imageUrl: "https://placehold.co/600x400/3B82F6/FFFFFF/png?text=Property+Resolution",
    clientQuote: "Their expertise in property law was invaluable in resolving our dispute.",
    clientName: "Jane Smith, Landowner",
    results: "Achieved a favorable settlement for the client, avoiding costly litigation."
  },
  {
    id: 3,
    title: "Contract Negotiation for SME",
    description: "Negotiated favorable contract terms for a small business, protecting their interests.",
    imageUrl: "https://placehold.co/600x400/10B981/FFFFFF/png?text=Contract+Negotiation",
    clientQuote: "We are grateful for their assistance in securing a beneficial contract.",
    clientName: "David Lee, Business Owner",
    results: "Secured a contract that increased the SME's profitability by 20%."
  },
];

interface CaseListProps {
  caseStudies: CaseStudy[];
  onCaseSelect: (caseStudy: CaseStudy) => void;
}

const CaseList: React.FC<CaseListProps> = ({ caseStudies, onCaseSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {caseStudies.map((caseStudy) => (
        <motion.div
          key={caseStudy.id}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={() => onCaseSelect(caseStudy)}
          whileHover={{ y: -5 }}
        >
          <div className="overflow-hidden rounded-2xl mb-4">
            <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
              <Image
                src={caseStudy.imageUrl}
                alt={caseStudy.title}
                width={600}
                height={400}
                className="object-cover"
              />
            </motion.div>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">{caseStudy.title}</h3>
          <p className="text-gray-300">{caseStudy.description}</p>
        </motion.div>
      ))}
    </div>
  );
};

interface CaseDetailsProps {
  caseStudy: CaseStudy | null;
}

const CaseDetails: React.FC<CaseDetailsProps> = ({ caseStudy }) => {
  if (!caseStudy) {
    return <div className="text-white">Select a case study to view details.</div>;
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">
      <h2 className="text-3xl font-bold text-white mb-4">{caseStudy.title}</h2>
      <div className="overflow-hidden rounded-2xl mb-4">
        <Image
          src={caseStudy.imageUrl}
          alt={caseStudy.title}
          width={600}
          height={400}
          className="object-cover"
        />
      </div>
      <p className="text-gray-300 mb-4">{caseStudy.description}</p>
      <blockquote className="text-gray-200 italic border-l-4 border-purple-500 pl-4 mb-4">
        "{caseStudy.clientQuote}" - {caseStudy.clientName}
      </blockquote>
      <div className="mb-4">
        <h4 className="text-xl font-semibold text-white">Results:</h4>
        <p className="text-gray-300">{caseStudy.results}</p>
      </div>
    </div>
  );
};

interface ClientQuotesProps {
  caseStudies: CaseStudy[];
}

const ClientQuotes: React.FC<ClientQuotesProps> = ({ caseStudies }) => {
  return (
    <motion.div
      animate={{ x: [0, -1000] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="flex gap-8 py-4 overflow-hidden"
    >
      {caseStudies.map((caseStudy) => (
        <div key={caseStudy.id} className="flex-shrink-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-4 w-[300px]">
          <p className="text-gray-200 italic text-sm">"{caseStudy.clientQuote}"</p>
          <p className="text-gray-300 text-xs mt-2">- {caseStudy.clientName}</p>
        </div>
      ))}
    </motion.div>
  );
};

const ResultsSection: React.FC<{ resultsText: string }> = ({ resultsText }) => {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">
      <h2 className="text-2xl font-semibold text-white mb-4">Overall Results</h2>
      <p className="text-gray-300">{resultsText}</p>
    </div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <div className="relative py-24 md:py-32">
      <Image
        src="https://placehold.co/1920x1080/0F172A/6366F1/png?text=Legal+Spy+Case+Studies"
        alt="Hero background"
        fill
        className="object-cover absolute inset-0 -z-10"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl -z-10" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent inline-block">
          Case Studies
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
          Explore real-world examples of successful legal solutions provided to our clients.
        </p>
      </div>
    </div>
  );
};

const Page: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const handleCaseSelect = (caseStudy: CaseStudy) => {
    setSelectedCaseStudy(caseStudy);
  };

  return (
    <div className="bg-black min-h-screen text-white font-inter">
      <HeroSection />

      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8">Our Success Stories</h2>
          <CaseList caseStudies={caseStudiesData} onCaseSelect={handleCaseSelect} />
        </div>
      </section>

      <section className="py-24 md:py-32 bg-gray-900">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8">Case Details</h2>
          <CaseDetails caseStudy={selectedCaseStudy} />
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8">Client Testimonials</h2>
          <ClientQuotes caseStudies={caseStudiesData} />
        </div>
      </section>

      <section className="py-24 md:py-32 bg-gray-900">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ResultsSection resultsText="Our commitment to excellence and client satisfaction has resulted in numerous successful outcomes. We strive to provide innovative and effective legal solutions tailored to each client's unique needs." />
        </div>
      </section>
    </div>
  );
};

export default Page;