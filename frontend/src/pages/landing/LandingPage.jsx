import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuthStore } from "../../store/authStore";
import {
  Zap,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Globe2,
  Compass,
  TrendingUp,
  Bot,
  Mail,
  Download,
  Target,
  Search,
  WandSparkles,
  Rocket,
  ChevronDown,
  Database,
  ShieldCheck,
  MousePointer2,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const features = [
  {
    icon: Globe2,
    title: "Precise Website Detection",
    description:
      "Automatically separates businesses into Website Found, No Website Listed, Unverified and Unreachable statuses.",
    color: "blue",
  },
  {
    icon: Compass,
    title: "Google Places Discovery",
    description:
      "Discover businesses worldwide by keyword, country and dynamically selected cities using Google Places data.",
    color: "violet",
  },
  {
    icon: TrendingUp,
    title: "Lead Quality Scoring",
    description:
      "Identify valuable prospects with intelligent 0–100 scoring based on reviews, customer activity and contact details.",
    color: "emerald",
  },
  {
    icon: Bot,
    title: "Gemini AI Sales Strategist",
    description:
      "Get AI assistance grounded in your real leads. Discover sales angles, pricing strategies and objection responses.",
    color: "purple",
  },
  {
    icon: Mail,
    title: "Multi-Channel Outreach",
    description:
      "Generate personalized cold emails, WhatsApp messages, Instagram DMs and Facebook Messenger pitches.",
    color: "pink",
  },
  {
    icon: Download,
    title: "Professional CSV Export",
    description:
      "Export selected or filtered leads with UTF-8 BOM encoding for Excel, Google Sheets and CRM applications.",
    color: "orange",
  },
];

const workflow = [
  {
    number: "01",
    icon: Target,
    title: "Select Your Target Market",
    description:
      "Choose your country, city and business niche. Find restaurants, dentists, agencies and more.",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover Qualified Leads",
    description:
      "Search businesses and filter those without a listed website to find potential opportunities.",
  },
  {
    number: "03",
    icon: WandSparkles,
    title: "Generate AI Pitches",
    description:
      "Create personalized website proposals, sales strategies and outreach messages.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Convert Into Clients",
    description:
      "Organize prospects, follow up and manage your lead pipeline from discovery to conversion.",
  },
];

const plans = [
  {
    name: "Freelancer",
    price: "29",
    description: "Perfect for solo web designers.",
    features: [
      "250 Lead Searches / mo",
      "Website Status Detection",
      "CSV Data Export",
      "Standard Support",
    ],
  },
  {
    name: "Professional",
    price: "79",
    description: "For growing design agencies.",
    popular: true,
    features: [
      "1,500 Lead Searches / mo",
      "AI Lead Analysis & Blueprints",
      "Multi-Channel Outreach Generator",
      "Priority Support Tickets",
    ],
  },
  {
    name: "Agency",
    price: "149",
    description: "For scale teams & high volume.",
    features: [
      "Unlimited Searches",
      "Custom Tagging & Notes",
      "Dedicated Account Manager",
      "Custom API Access",
    ],
  },
];

const faqs = [
  {
    question: "Where does LeadSpark source business data?",
    answer:
      "LeadSpark queries Google Places Platform and related location services to discover business listings. Data availability and coverage depend on the selected location and Google API results.",
  },
  {
    question: "How does website detection work?",
    answer:
      "LeadSpark checks whether an official website URL is associated with a business profile. Businesses without a listed URL are classified as No Website Listed. This does not necessarily mean that the business has no website.",
  },
  {
    question: "Can I export leads to Excel or my CRM?",
    answer:
      "Yes! Selected or filtered leads can be downloaded as CSV files with UTF-8 BOM encoding for compatibility with Excel, Google Sheets and supported CRM tools.",
  },
  {
    question: "How does the Gemini AI assistant help?",
    answer:
      "The AI assistant can help analyze available leads, suggest sales approaches, create outreach messages, recommend website features and help answer client objections.",
  },
  {
    question: "Who should use LeadSpark?",
    answer:
      "LeadSpark is designed for freelance web developers, web design agencies, digital marketing professionals and sales teams looking for potential business clients.",
  },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
  violet:
    "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
  emerald:
    "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
  purple:
    "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
  pink: "bg-pink-50 text-pink-600 group-hover:bg-pink-600 group-hover:text-white",
  orange:
    "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
};

const Reveal = ({ children, className = "", delay = 0 }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    transition={{ delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export const LandingPage = () => {
  const { user } = useAuthStore();
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <div
      id="home"
      className="min-h-screen overflow-hidden bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-700"
    >
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#F0F6FF] via-white to-white pb-24 pt-20 sm:pb-28 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-250px] h-[650px] w-[850px] -translate-x-1/2 rounded-full bg-blue-200/40 blur-[120px]" />

          <motion.div
            animate={{ x: [0, 50, -30, 0], y: [0, 30, -20, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-40 top-60 h-80 w-80 rounded-full bg-violet-200/50 blur-[100px]"
          />

          <motion.div
            animate={{ x: [0, -40, 30, 0], y: [0, -25, 25, 0] }}
            transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-40 top-48 h-96 w-96 rounded-full bg-cyan-200/40 blur-[110px]"
          />

          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)",
              backgroundSize: "55px 55px",
              maskImage: "linear-gradient(to bottom, black, transparent 80%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-blue-700 shadow-sm sm:text-xs">
              <Sparkles size={15} className="text-violet-500" />
              Intelligent Lead Generation Platform
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[9px] text-blue-700">
                AI POWERED
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mx-auto mt-9 max-w-5xl text-4xl font-black leading-[1.13] tracking-tight text-slate-900 sm:text-6xl lg:text-[76px]"
          >
            Find Businesses That
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Need Your Website.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-500 sm:text-base"
          >
            Stop searching blindly for clients. Discover businesses, identify
            website opportunities, qualify potential leads and generate
            personalized AI-powered outreach — all in one platform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-col justify-center gap-4 sm:flex-row"
          >
            {user ? (
              <Link
                to="/dashboard"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition-all hover:-translate-y-1 hover:shadow-blue-500/40"
              >
                Go to Dashboard
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition-all hover:-translate-y-1 hover:shadow-blue-500/40"
                >
                  Start Free Discovery
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-700 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600 hover:shadow-lg"
                >
                  <MousePointer2 size={17} className="text-blue-600" />
                  Explore Dashboard
                </Link>
              </>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[11px] font-semibold text-slate-500"
          >
            {[
              "Google Places Discovery",
              "Smart Website Detection",
              "AI-Powered Outreach",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-500" />
                {item}
              </span>
            ))}
          </motion.div>

          {/* Decorative hero artwork */}
          <div className="relative mx-auto mt-20 flex h-48 max-w-3xl items-center justify-center sm:mt-24 sm:h-56">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              className="absolute h-48 w-48 rounded-full border border-dashed border-blue-300/70 sm:h-56 sm:w-56"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              className="absolute h-36 w-36 rounded-full border border-violet-200 sm:h-44 sm:w-44"
            />

            <motion.div
              animate={{ scale: [1, 1.07, 1], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 text-white shadow-2xl shadow-blue-500/30 sm:h-28 sm:w-28"
            >
              <Zap size={48} fill="white" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute left-[8%] top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-xl shadow-blue-100 sm:left-[17%]"
            >
              <Globe2 size={25} />
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute right-[8%] top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-100 bg-white text-violet-600 shadow-xl shadow-violet-100 sm:right-[17%]"
            >
              <Bot size={25} />
            </motion.div>

            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-0 left-[20%] flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-500 shadow-lg"
            >
              <TrendingUp size={22} />
            </motion.div>

            <motion.div
              animate={{ x: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute bottom-0 right-[20%] flex h-12 w-12 items-center justify-center rounded-xl border border-amber-100 bg-white text-amber-500 shadow-lg"
            >
              <Target size={22} />
            </motion.div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute left-[1%] top-1/2 hidden rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-lg sm:block"
            >
              <span className="mr-2 text-blue-500">✦</span> Smart Discovery
            </motion.div>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 3.8, repeat: Infinity }}
              className="absolute right-[1%] top-1/2 hidden rounded-xl border border-violet-100 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-lg sm:block"
            >
              <span className="mr-2 text-violet-500">✦</span> AI Intelligence
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-slate-100 bg-slate-50/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-5 text-center sm:justify-between sm:px-8">
          {[
            [Database, "Real Business Data"],
            [Bot, "AI-Powered Intelligence"],
            [ShieldCheck, "Smart Qualification"],
            [Download, "Easy Data Export"],
          ].map(([Icon, label]) => (
            <div
              key={label}
              className="flex items-center gap-2 text-xs font-bold text-slate-500"
            >
              <Icon size={18} className="text-blue-600" />
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="relative scroll-mt-24 bg-white py-24 sm:py-28"
      >
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
              Powerful Features
            </span>
            <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
              Everything You Need to
              <span className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Find Better Clients.
              </span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              A complete lead generation toolkit designed to help freelancers
              and agencies discover opportunities and grow faster.
            </p>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  whileHover={{ y: -9 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60"
                >
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${colorStyles[feature.color]}`}
                  >
                    <Icon size={25} />
                  </div>
                  <h3 className="relative mt-6 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="relative mt-3 text-xs leading-7 text-slate-500 sm:text-sm">
                    {feature.description}
                  </p>
                  <div className="relative mt-6 flex items-center gap-2 text-xs font-bold text-blue-600 transition-all group-hover:gap-3">
                    Explore capability <ArrowRight size={14} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* HIGHLIGHT BANNER */}
      <section className="px-5 py-12 sm:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-8 shadow-xl shadow-blue-200 sm:p-14">
            <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border-[45px] border-white/[0.10]" />
            <div className="absolute -bottom-40 right-1/3 h-80 w-80 rounded-full bg-cyan-300/20 blur-[80px]" />

            <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
                  <Zap size={13} /> Work smarter, not harder
                </div>
                <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">
                  Your Next Client Is Out There. Find Them.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100">
                  Turn business discovery into a repeatable client acquisition
                  workflow with intelligent tools built for modern web
                  professionals.
                </p>
              </div>

              <Link
                to={user ? "/dashboard" : "/register"}
                className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-blue-600 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-50"
              >
                {user ? "Go to Dashboard" : "Start Free Discovery"}
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* WORKFLOW */}
      <section
        id="workflow"
        className="relative scroll-mt-24 bg-white py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
              How It Works
            </span>
            <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
              From Search to Signed Client
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              A simple four-step workflow designed to turn local business data
              into real revenue.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black tracking-widest text-blue-600">
                      STEP {step.number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={20} />
                    </div>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-6 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="relative scroll-mt-24 bg-slate-50/70 py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
              Pricing Plans
            </span>
            <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
              Simple Plans That Scale With You
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Start finding clients today and upgrade as your outreach grows.
            </p>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-8 transition-all ${
                  plan.popular
                    ? "border-blue-500 bg-white shadow-xl shadow-blue-500/10"
                    : "border-slate-200 bg-white shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    {plan.description}
                  </p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-slate-900">
                      ${plan.price}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      / month
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6 text-xs text-slate-600">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-emerald-500"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={user ? "/dashboard" : "/register"}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-extrabold transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-xl"
                      : "border border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {user ? "Go to Dashboard" : "Get Started"}
                  <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="mb-14 text-center">
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-3">
            {faqs.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-slate-900 hover:bg-slate-50"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180 text-blue-600" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 py-4 text-xs leading-7 text-slate-500 sm:text-sm">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-50/70 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-xs text-slate-500 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 font-bold text-slate-700">
            <Zap size={16} className="text-blue-600" />
            <span>LeadSpark</span>
          </div>
          <p>© {new Date().getFullYear()} LeadSpark. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-blue-600">
              Home
            </a>
            <a href="#features" className="hover:text-blue-600">
              Features
            </a>
            <a href="#workflow" className="hover:text-blue-600">
              How It Works
            </a>
            <a href="#pricing" className="hover:text-blue-600">
              Pricing
            </a>
            <a href="#faq" className="hover:text-blue-600">
              FAQ
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage; 