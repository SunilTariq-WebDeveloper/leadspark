// // import React from 'react';
// // import { Link } from 'react-router-dom';
// // import {
// //   Search,
// //   Globe2,
// //   ShieldCheck,
// //   Bot,
// //   Download,
// //   ArrowRight,
// //   CheckCircle2,
// //   Building2,
// //   Sparkles,
// //   Mail,
// //   Star,
// //   Layers,
// //   TrendingUp,
// //   Compass
// // } from 'lucide-react';

// // export const LandingPage = () => {
// //   return (
// //     <div className="min-h-screen bg-[#F8FAFC] text-text-primary flex flex-col font-sans selection:bg-primary-pale selection:text-primary">
// //       {/* Top Navbar */}
// //       <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur-md">
// //         <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
// //           <Link to="/" className="flex items-center gap-2.5">
// //             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm font-bold text-lg">
// //               ⚡
// //             </div>
// //             <span className="font-bold text-xl tracking-tight text-text-primary">
// //               LeadSpark
// //             </span>
// //           </Link>

// //           <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-text-secondary">
// //             <a href="#features" className="hover:text-primary transition-colors">Features</a>
// //             <a href="#workflow" className="hover:text-primary transition-colors">How It Works</a>
// //             <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
// //             <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
// //           </nav>

// //           <div className="flex items-center gap-3">
// //             <Link
// //               to="/login"
// //               className="text-xs font-semibold text-text-primary hover:text-primary transition-colors px-3 py-2"
// //             >
// //               Sign In
// //             </Link>
// //             <Link
// //               to="/register"
// //               className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
// //             >
// //               <span>Get Started</span>
// //               <ArrowRight className="w-3.5 h-3.5" />
// //             </Link>
// //           </div>
// //         </div>
// //       </header>

// //       {/* Hero Section */}
// //       <section className="relative overflow-hidden py-16 md:py-24 border-b border-border bg-white">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
// //           <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-primary-pale px-3.5 py-1 text-xs font-semibold text-primary mb-6">
// //             <Sparkles className="w-3.5 h-3.5" />
// //             <span>High-Conviction B2B Web Design Prospecting</span>
// //           </div>

// //           <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary max-w-4xl mx-auto leading-tight">
// //             Discover Local Businesses That <span className="text-primary">Need a Website</span>
// //           </h1>

// //           <p className="mt-5 text-sm sm:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed">
// //             Over 60% of small businesses in global cities operate with customer traffic but lack an official website. LeadSpark identifies them via official Google Places data, evaluates their conversion potential, and drafts customized outreach pitches.
// //           </p>

// //           <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
// //             <Link
// //               to="/register"
// //               className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-primary-dark transition-all"
// //             >
// //               <span>Start Free Discovery</span>
// //               <ArrowRight className="w-4 h-4" />
// //             </Link>
// //             <Link
// //               to="/login"
// //               className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-7 py-3.5 text-sm font-semibold text-text-primary shadow-sm hover:bg-slate-50 transition-all"
// //             >
// //               <span>Sign In to Dashboard</span>
// //             </Link>
// //           </div>

// //           <div className="mt-6 flex items-center justify-center gap-6 text-xs text-text-secondary">
// //             <span className="flex items-center gap-1.5">
// //               <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Real Google Places Data
// //             </span>
// //             <span className="flex items-center gap-1.5">
// //               <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Accurate Website Detection
// //             </span>
// //             <span className="flex items-center gap-1.5">
// //               <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Instant CSV Export
// //             </span>
// //           </div>

// //           {/* Interactive Hero Preview Graphic */}
// //           <div className="mt-12 max-w-4xl mx-auto rounded-2xl border border-border bg-white p-4 sm:p-6 shadow-modal text-left">
// //             <div className="flex items-center justify-between pb-4 border-b border-border">
// //               <div className="flex items-center gap-2">
// //                 <span className="h-3 w-3 rounded-full bg-rose-400" />
// //                 <span className="h-3 w-3 rounded-full bg-amber-400" />
// //                 <span className="h-3 w-3 rounded-full bg-emerald-400" />
// //                 <span className="text-xs font-semibold text-text-secondary ml-2">LeadSpark Live Engine</span>
// //               </div>
// //               <span className="text-[11px] font-semibold text-primary bg-primary-pale px-2.5 py-0.5 rounded-full border border-blue-100">
// //                 Live Search Preview
// //               </span>
// //             </div>

// //             <div className="py-4 space-y-3">
// //               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
// //                 <div className="p-3 bg-slate-50 rounded-xl border border-border">
// //                   <span className="text-text-secondary block text-[11px]">Keyword</span>
// //                   <span className="font-bold text-text-primary">Dental Clinics</span>
// //                 </div>
// //                 <div className="p-3 bg-slate-50 rounded-xl border border-border">
// //                   <span className="text-text-secondary block text-[11px]">Location</span>
// //                   <span className="font-bold text-text-primary">London, United Kingdom</span>
// //                 </div>
// //                 <div className="p-3 bg-slate-50 rounded-xl border border-border">
// //                   <span className="text-text-secondary block text-[11px]">Filter</span>
// //                   <span className="font-bold text-amber-700">No Website Listed Only</span>
// //                 </div>
// //               </div>

// //               {/* Sample Table Row Mockup */}
// //               <div className="rounded-xl border border-border p-3.5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
// //                 <div>
// //                   <div className="flex items-center gap-2">
// //                     <span className="font-bold text-text-primary">Westminster Orthodontic Studio</span>
// //                     <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-semibold text-[10px]">
// //                       No Website Listed
// //                     </span>
// //                   </div>
// //                   <div className="text-[11px] text-text-secondary mt-1 flex items-center gap-3">
// //                     <span className="flex items-center gap-1 font-semibold text-text-primary">
// //                       <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> 4.9 (84 reviews)
// //                     </span>
// //                     <span>•</span>
// //                     <span>+44 20 7946 0912</span>
// //                     <span>•</span>
// //                     <span>London, UK</span>
// //                   </div>
// //                 </div>

// //                 <div className="flex items-center gap-2 shrink-0">
// //                   <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-lg font-bold text-xs">
// //                     Score: 92/100
// //                   </span>
// //                   <span className="bg-primary text-white px-3 py-1.5 rounded-xl font-semibold text-xs shadow-sm">
// //                     Generate Outreach
// //                   </span>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Features Grid */}
// //       <section id="features" className="py-20 bg-[#F8FAFC] border-b border-border">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center max-w-2xl mx-auto mb-14">
// //             <span className="text-xs font-bold text-primary uppercase tracking-wider">Features</span>
// //             <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary mt-1">
// //               Engineered for Web Agencies & Freelancers
// //             </h2>
// //             <p className="text-xs text-text-secondary mt-2">
// //               Every tool you need to discover, qualify, pitch, and organize web design prospects.
// //             </p>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //             <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-3">
// //               <div className="p-3 bg-primary-pale text-primary rounded-xl w-fit">
// //                 <Globe2 className="w-5 h-5" />
// //               </div>
// //               <h3 className="font-bold text-sm text-text-primary">Precise Website Detection</h3>
// //               <p className="text-xs text-text-secondary leading-relaxed">
// //                 Automatically separates businesses into 4 accurate statuses: Website Found, No Website Listed, Website Unverified, and Website Unreachable.
// //               </p>
// //             </div>

// //             <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-3">
// //               <div className="p-3 bg-amber-50 text-amber-600 rounded-xl w-fit">
// //                 <Compass className="w-5 h-5" />
// //               </div>
// //               <h3 className="font-bold text-sm text-text-primary">Google Places API Discovery</h3>
// //               <p className="text-xs text-text-secondary leading-relaxed">
// //                 Discover businesses anywhere in the world by keyword, country, and dynamic dependent cities using official Google Maps platform endpoints.
// //               </p>
// //             </div>

// //             <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-3">
// //               <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
// //                 <TrendingUp className="w-5 h-5" />
// //               </div>
// //               <h3 className="font-bold text-sm text-text-primary">Lead Quality Scoring</h3>
// //               <p className="text-xs text-text-secondary leading-relaxed">
// //                 Identifies high-value clients using a 0-100 score prioritizing businesses with great customer reviews, active customer bases, and verified phone numbers.
// //               </p>
// //             </div>

// //             <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-3">
// //               <div className="p-3 bg-blue-50 text-primary rounded-xl w-fit">
// //                 <Bot className="w-5 h-5" />
// //               </div>
// //               <h3 className="font-bold text-sm text-text-primary">Gemini AI Sales Strategist</h3>
// //               <p className="text-xs text-text-secondary leading-relaxed">
// //                 Interactive sales assistant grounded in your real MySQL leads. Formulate sales angles, pricing tiers, and client objection responses.
// //               </p>
// //             </div>

// //             <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-3">
// //               <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl w-fit">
// //                 <Mail className="w-5 h-5" />
// //               </div>
// //               <h3 className="font-bold text-sm text-text-primary">Multi-Channel Outreach Generator</h3>
// //               <p className="text-xs text-text-secondary leading-relaxed">
// //                 Draft customized cold messages for Email, WhatsApp, Instagram DMs, and Facebook Messenger tailored to each specific business niche.
// //               </p>
// //             </div>

// //             <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-3">
// //               <div className="p-3 bg-slate-100 text-slate-700 rounded-xl w-fit">
// //                 <Download className="w-5 h-5" />
// //               </div>
// //               <h3 className="font-bold text-sm text-text-primary">RFC 4180 CSV Export</h3>
// //               <p className="text-xs text-text-secondary leading-relaxed">
// //                 Download selected or filtered leads with UTF-8 BOM encoding for seamless instant import into Microsoft Excel, Google Sheets, or CRM tools.
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Workflow Section */}
// //       <section id="workflow" className="py-20 bg-white border-b border-border">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center max-w-2xl mx-auto mb-14">
// //             <span className="text-xs font-bold text-primary uppercase tracking-wider">Workflow</span>
// //             <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary mt-1">
// //               From Discovery to Signed Client in 4 Steps
// //             </h2>
// //           </div>

// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// //             <div className="p-5 rounded-2xl bg-slate-50 border border-border space-y-2">
// //               <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold text-xs">
// //                 1
// //               </div>
// //               <h4 className="font-bold text-xs text-text-primary">Select Target Market</h4>
// //               <p className="text-xs text-text-secondary">
// //                 Choose a country, city, and business niche (e.g. Restaurants in Lahore, Dentists in London).
// //               </p>
// //             </div>

// //             <div className="p-5 rounded-2xl bg-slate-50 border border-border space-y-2">
// //               <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold text-xs">
// //                 2
// //               </div>
// //               <h4 className="font-bold text-xs text-text-primary">Filter 'No Website'</h4>
// //               <p className="text-xs text-text-secondary">
// //                 Instantly filter out businesses that already have active websites to pinpoint prime candidates.
// //               </p>
// //             </div>

// //             <div className="p-5 rounded-2xl bg-slate-50 border border-border space-y-2">
// //               <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold text-xs">
// //                 3
// //               </div>
// //               <h4 className="font-bold text-xs text-text-primary">AI Pitch Blueprint</h4>
// //               <p className="text-xs text-text-secondary">
// //                 Generate tailored website proposal features and high-conversion cold emails or WhatsApp messages.
// //               </p>
// //             </div>

// //             <div className="p-5 rounded-2xl bg-slate-50 border border-border space-y-2">
// //               <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold text-xs">
// //                 4
// //               </div>
// //               <h4 className="font-bold text-xs text-text-primary">Close the Contract</h4>
// //               <p className="text-xs text-text-secondary">
// //                 Track status across your CRM pipeline from New to Contacted, Follow-up, and Converted.
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Pricing Section */}
// //       <section id="pricing" className="py-20 bg-[#F8FAFC] border-b border-border">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center max-w-2xl mx-auto mb-14">
// //             <span className="text-xs font-bold text-primary uppercase tracking-wider">Pricing</span>
// //             <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary mt-1">
// //               Transparent Plans for Growth
// //             </h2>
// //             <p className="text-xs text-text-secondary mt-2">
// //               Simple pricing that scales with your agency's client acquisition needs.
// //             </p>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
// //             {/* Starter */}
// //             <div className="rounded-2xl border border-border bg-white p-6 shadow-card flex flex-col justify-between">
// //               <div>
// //                 <span className="text-xs font-bold text-text-secondary uppercase">Freelancer</span>
// //                 <div className="text-2xl font-black text-text-primary mt-2">$29<span className="text-xs font-normal text-text-muted">/month</span></div>
// //                 <p className="text-xs text-text-secondary mt-1">Perfect for solo web designers.</p>
// //                 <ul className="mt-6 space-y-2.5 text-xs text-text-secondary">
// //                   <li className="flex items-center gap-2">✓ 250 Lead Searches / mo</li>
// //                   <li className="flex items-center gap-2">✓ Website Status Detection</li>
// //                   <li className="flex items-center gap-2">✓ CSV Data Export</li>
// //                   <li className="flex items-center gap-2">✓ Standard Support</li>
// //                 </ul>
// //               </div>
// //               <Link to="/register" className="mt-8 block text-center rounded-xl border border-border bg-white py-2.5 text-xs font-semibold text-text-primary hover:bg-slate-50 transition-colors">
// //                 Get Started
// //               </Link>
// //             </div>

// //             {/* Pro */}
// //             <div className="rounded-2xl border-2 border-primary bg-white p-6 shadow-modal flex flex-col justify-between relative">
// //               <span className="absolute -top-3 right-6 bg-primary text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
// //                 Most Popular
// //               </span>
// //               <div>
// //                 <span className="text-xs font-bold text-primary uppercase">Professional</span>
// //                 <div className="text-2xl font-black text-text-primary mt-2">$79<span className="text-xs font-normal text-text-muted">/month</span></div>
// //                 <p className="text-xs text-text-secondary mt-1">For growing design agencies.</p>
// //                 <ul className="mt-6 space-y-2.5 text-xs text-text-secondary">
// //                   <li className="flex items-center gap-2">✓ 1,500 Lead Searches / mo</li>
// //                   <li className="flex items-center gap-2">✓ AI Lead Analysis & Blueprints</li>
// //                   <li className="flex items-center gap-2">✓ Multi-Channel Outreach Generator</li>
// //                   <li className="flex items-center gap-2">✓ Priority Support Tickets</li>
// //                 </ul>
// //               </div>
// //               <Link to="/register" className="mt-8 block text-center rounded-xl bg-primary py-2.5 text-xs font-semibold text-white hover:bg-primary-dark transition-colors shadow-sm">
// //                 Start Pro Trial
// //               </Link>
// //             </div>

// //             {/* Agency */}
// //             <div className="rounded-2xl border border-border bg-white p-6 shadow-card flex flex-col justify-between">
// //               <div>
// //                 <span className="text-xs font-bold text-text-secondary uppercase">Agency</span>
// //                 <div className="text-2xl font-black text-text-primary mt-2">$149<span className="text-xs font-normal text-text-muted">/month</span></div>
// //                 <p className="text-xs text-text-secondary mt-1">For scale teams & high volume.</p>
// //                 <ul className="mt-6 space-y-2.5 text-xs text-text-secondary">
// //                   <li className="flex items-center gap-2">✓ Unlimited Searches</li>
// //                   <li className="flex items-center gap-2">✓ Custom Tagging & Notes</li>
// //                   <li className="flex items-center gap-2">✓ Dedicated Account Manager</li>
// //                   <li className="flex items-center gap-2">✓ Custom API Access</li>
// //                 </ul>
// //               </div>
// //               <Link to="/register" className="mt-8 block text-center rounded-xl border border-border bg-white py-2.5 text-xs font-semibold text-text-primary hover:bg-slate-50 transition-colors">
// //                 Contact Sales
// //               </Link>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Customer FAQ */}
// //       <section id="faq" className="py-20 bg-white border-b border-border">
// //         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center mb-12">
// //             <span className="text-xs font-bold text-primary uppercase tracking-wider">FAQ</span>
// //             <h2 className="text-2xl font-extrabold text-text-primary mt-1">
// //               Frequently Asked Questions
// //             </h2>
// //           </div>

// //           <div className="space-y-4 text-xs">
// //             <div className="p-4 rounded-xl border border-border bg-slate-50/60">
// //               <h4 className="font-bold text-text-primary text-sm mb-1">
// //                 Where does LeadSpark source business data?
// //               </h4>
// //               <p className="text-text-secondary leading-relaxed">
// //                 LeadSpark queries the official Google Places Platform and Geocoding APIs, guaranteeing real-time verified business listings across global metropolitan areas.
// //               </p>
// //             </div>

// //             <div className="p-4 rounded-xl border border-border bg-slate-50/60">
// //               <h4 className="font-bold text-text-primary text-sm mb-1">
// //                 How does the website detection work?
// //               </h4>
// //               <p className="text-text-secondary leading-relaxed">
// //                 We inspect Google Places business profiles to verify if an official website URL is linked. Businesses with no link are classified as "No Website Listed", making them ideal candidates for web development outreach.
// //               </p>
// //             </div>

// //             <div className="p-4 rounded-xl border border-border bg-slate-50/60">
// //               <h4 className="font-bold text-text-primary text-sm mb-1">
// //                 Can I export leads to Excel or my CRM?
// //               </h4>
// //               <p className="text-text-secondary leading-relaxed">
// //                 Yes! Every search or saved list can be downloaded with one click as a properly formatted UTF-8 CSV with BOM, ready for instant import into Microsoft Excel, Google Sheets, or CRM systems.
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Footer */}
// //       <footer className="py-10 bg-white border-t border-border text-xs text-text-secondary">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
// //           <div className="flex items-center gap-2">
// //             <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white font-bold text-xs">
// //               ⚡
// //             </div>
// //             <span className="font-bold text-sm text-text-primary">LeadSpark</span>
// //             <span className="text-text-muted">© 2026. All rights reserved.</span>
// //           </div>

// //           <div className="flex items-center gap-6">
// //             <Link to="/login" className="hover:text-primary transition-colors">Sign In</Link>
// //             <Link to="/register" className="hover:text-primary transition-colors">Register</Link>
// //             <a href="mailto:support@leadspark.com" className="hover:text-primary transition-colors">support@leadspark.com</a>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // };

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Search,
//   Globe2,
//   ShieldCheck,
//   Bot,
//   Download,
//   ArrowRight,
//   CheckCircle2,
//   Building2,
//   Sparkles,
//   Mail,
//   Star,
//   Layers,
//   TrendingUp,
//   Compass,
//   Menu,
//   X,
//   Zap,
//   Target,
//   BarChart3,
//   MapPin,
//   Phone,
//   ExternalLink,
//   ChevronDown,
//   Play,
//   MousePointer2,
//   Send,
//   Clock3,
//   Check,
//   Database,
//   Rocket,
//   Shield,
//   Activity,
//   WandSparkles,
// } from "lucide-react";

// const fadeUp = {
//   hidden: { opacity: 0, y: 35 },
//   visible: { opacity: 1, y: 0 },
// };

// const stagger = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.12 } },
// };

// const reveal = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.65, ease: "easeOut" },
//   },
// };

// const features = [
//   {
//     icon: Globe2,
//     title: "Precise Website Detection",
//     description:
//       "Automatically separates businesses into Website Found, No Website Listed, Unverified and Unreachable statuses.",
//     color: "blue",
//   },
//   {
//     icon: Compass,
//     title: "Google Places Discovery",
//     description:
//       "Discover businesses worldwide by keyword, country, and dynamically selected cities using Google Places data.",
//     color: "violet",
//   },
//   {
//     icon: TrendingUp,
//     title: "Lead Quality Scoring",
//     description:
//       "Identify valuable prospects with intelligent 0–100 scoring based on reviews, customer activity and contact details.",
//     color: "emerald",
//   },
//   {
//     icon: Bot,
//     title: "Gemini AI Sales Strategist",
//     description:
//       "Get AI assistance grounded in your real leads. Discover sales angles, pricing strategies and objection responses.",
//     color: "purple",
//   },
//   {
//     icon: Mail,
//     title: "Multi-Channel Outreach",
//     description:
//       "Generate personalized cold emails, WhatsApp messages, Instagram DMs and Facebook Messenger pitches.",
//     color: "pink",
//   },
//   {
//     icon: Download,
//     title: "Professional CSV Export",
//     description:
//       "Export selected or filtered leads with UTF-8 BOM encoding for Excel, Google Sheets and CRM applications.",
//     color: "orange",
//   },
// ];

// const workflow = [
//   {
//     number: "01",
//     icon: Target,
//     title: "Select Your Target Market",
//     description:
//       "Choose your country, city and business niche. Find restaurants, dentists, agencies and more.",
//   },
//   {
//     number: "02",
//     icon: Search,
//     title: "Discover Qualified Leads",
//     description:
//       "Search businesses and filter those without a listed website to find potential opportunities.",
//   },
//   {
//     number: "03",
//     icon: WandSparkles,
//     title: "Generate AI Pitches",
//     description:
//       "Create personalized website proposals, sales strategies and outreach messages.",
//   },
//   {
//     number: "04",
//     icon: Rocket,
//     title: "Convert Into Clients",
//     description:
//       "Organize prospects, follow up and manage your lead pipeline from discovery to conversion.",
//   },
// ];

// const faqs = [
//   {
//     question: "Where does LeadSpark source business data?",
//     answer:
//       "LeadSpark queries Google Places Platform and related location services to discover business listings. Data availability and coverage depend on the selected location and Google API results.",
//   },
//   {
//     question: "How does website detection work?",
//     answer:
//       "LeadSpark checks whether an official website URL is associated with a business profile. Businesses without a listed URL are classified as No Website Listed. This does not necessarily mean that the business has no website.",
//   },
//   {
//     question: "Can I export leads to Excel or my CRM?",
//     answer:
//       "Yes! Selected or filtered leads can be downloaded as CSV files with UTF-8 BOM encoding for compatibility with Excel, Google Sheets and supported CRM tools.",
//   },
//   {
//     question: "How does the Gemini AI assistant help?",
//     answer:
//       "The AI assistant can help analyze available leads, suggest sales approaches, create outreach messages, recommend website features and help answer client objections.",
//   },
//   {
//     question: "Who should use LeadSpark?",
//     answer:
//       "LeadSpark is designed for freelance web developers, web design agencies, digital marketing professionals and sales teams looking for potential business clients.",
//   },
// ];

// const plans = [
//   {
//     name: "Freelancer",
//     price: "29",
//     description: "Perfect for solo web designers.",
//     features: [
//       "250 Lead Searches / mo",
//       "Website Status Detection",
//       "CSV Data Export",
//       "Standard Support",
//     ],
//   },
//   {
//     name: "Professional",
//     price: "79",
//     description: "For growing design agencies.",
//     popular: true,
//     features: [
//       "1,500 Lead Searches / mo",
//       "AI Lead Analysis & Blueprints",
//       "Multi-Channel Outreach Generator",
//       "Priority Support Tickets",
//     ],
//   },
//   {
//     name: "Agency",
//     price: "149",
//     description: "For scale teams & high volume.",
//     features: [
//       "Unlimited Searches",
//       "Custom Tagging & Notes",
//       "Dedicated Account Manager",
//       "Custom API Access",
//     ],
//   },
// ];

// const colorStyles = {
//   blue: "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white",
//   violet:
//     "bg-violet-500/10 text-violet-400 group-hover:bg-violet-500 group-hover:text-white",
//   emerald:
//     "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white",
//   purple:
//     "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white",
//   pink: "bg-pink-500/10 text-pink-400 group-hover:bg-pink-500 group-hover:text-white",
//   orange:
//     "bg-orange-500/10 text-orange-400 group-hover:bg-orange-500 group-hover:text-white",
// };

// const Reveal = ({ children, className = "", delay = 0 }) => (
//   <motion.div
//     variants={reveal}
//     initial="hidden"
//     whileInView="visible"
//     viewport={{ once: true, amount: 0.15 }}
//     transition={{ delay }}
//     className={className}
//   >
//     {children}
//   </motion.div>
// );

// const DashboardPreview = () => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 55, scale: 0.94 }}
//       animate={{ opacity: 1, y: 0, scale: 1 }}
//       transition={{ duration: 0.9, delay: 0.25 }}
//       className="relative mx-auto mt-16 max-w-5xl"
//     >
//       <div className="absolute -inset-5 rounded-[35px] bg-blue-500/20 blur-3xl" />

//       <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#10192D] shadow-2xl shadow-blue-950/50">
//         <div className="flex items-center justify-between border-b border-white/10 bg-[#172238] px-5 py-4">
//           <div className="flex items-center gap-3">
//             <div className="flex gap-1.5">
//               <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
//               <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
//               <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
//             </div>
//             <span className="text-xs font-semibold text-slate-300">
//               LeadSpark / Discovery Engine
//             </span>
//           </div>
//           <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-bold text-emerald-400">
//             <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
//             ENGINE READY
//           </div>
//         </div>

//         <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-[1fr_230px] md:p-7">
//           <div>
//             <div className="mb-5 flex items-center justify-between">
//               <div>
//                 <p className="text-xs text-slate-400">Discovery Overview</p>
//                 <h3 className="mt-1 text-xl font-bold text-white">
//                   Find your next client.
//                 </h3>
//               </div>
//               <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
//                 <Activity size={21} />
//               </div>
//             </div>

//             <div className="mb-5 grid grid-cols-3 gap-3">
//               {[
//                 ["Businesses", "2,480", Building2],
//                 ["No Website", "684", Globe2],
//                 ["High Potential", "192", TrendingUp],
//               ].map(([label, value, Icon], i) => (
//                 <motion.div
//                   key={label}
//                   whileHover={{ y: -5 }}
//                   className="rounded-xl border border-white/10 bg-white/[0.035] p-3"
//                 >
//                   <Icon className="mb-3 text-blue-400" size={17} />
//                   <p className="text-lg font-extrabold text-white sm:text-2xl">
//                     {value}
//                   </p>
//                   <p className="mt-1 text-[10px] text-slate-400">{label}</p>
//                 </motion.div>
//               ))}
//             </div>

//             <div className="rounded-xl border border-white/10 bg-[#172238] p-4">
//               <div className="mb-4 flex items-center justify-between">
//                 <span className="text-xs font-bold text-white">
//                   Qualified Business Leads
//                 </span>
//                 <span className="text-[10px] text-blue-400">
//                   View all leads →
//                 </span>
//               </div>

//               <div className="space-y-3">
//                 {[
//                   ["Westminster Dental Studio", "London, UK", "92"],
//                   ["Elite Fitness Center", "Manchester, UK", "87"],
//                   ["Urban Coffee House", "Birmingham, UK", "95"],
//                 ].map((lead, i) => (
//                   <motion.div
//                     key={lead[0]}
//                     initial={{ opacity: 0, x: -15 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.9 + i * 0.15 }}
//                     className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.025] p-3"
//                   >
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
//                         <Building2 size={17} />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="truncate text-[11px] font-bold text-white">
//                           {lead[0]}
//                         </p>
//                         <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
//                           <MapPin size={10} /> {lead[1]}
//                         </p>
//                       </div>
//                     </div>
//                     <div className="shrink-0 text-right">
//                       <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-[10px] font-bold text-emerald-400">
//                         {lead[2]}/100
//                       </span>
//                       <p className="mt-1 text-[9px] text-slate-500">
//                         Lead score
//                       </p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="space-y-4">
//             <div className="rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500/20 to-violet-500/10 p-4">
//               <div className="mb-3 flex items-center gap-2 text-blue-300">
//                 <Bot size={18} />
//                 <span className="text-xs font-bold">AI Sales Strategist</span>
//               </div>
//               <p className="text-xs leading-relaxed text-slate-300">
//                 Discover businesses with strong potential and generate
//                 personalized sales opportunities.
//               </p>
//               <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-slate-400">
//                 Ask AI anything...{" "}
//                 <Send className="ml-auto text-blue-400" size={13} />
//               </div>
//             </div>

//             <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
//               <p className="mb-3 text-xs font-bold text-white">
//                 Lead Distribution
//               </p>
//               <div className="space-y-3">
//                 {[
//                   ["No Website Listed", "68%", "bg-blue-500"],
//                   ["Website Found", "22%", "bg-emerald-500"],
//                   ["Unverified", "10%", "bg-amber-400"],
//                 ].map(([name, percentage, color]) => (
//                   <div key={name}>
//                     <div className="mb-1.5 flex justify-between text-[10px]">
//                       <span className="text-slate-400">{name}</span>
//                       <span className="font-bold text-white">{percentage}</span>
//                     </div>
//                     <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         animate={{ width: percentage }}
//                         transition={{ duration: 1.2, delay: 1 }}
//                         className={`h-full rounded-full ${color}`}
//                       />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3">
//               <ShieldCheck className="shrink-0 text-emerald-400" size={20} />
//               <div>
//                 <p className="text-[11px] font-bold text-emerald-400">
//                   Smart Discovery
//                 </p>
//                 <p className="text-[9px] text-slate-400">
//                   Organize and qualify prospects
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[10px] text-slate-500">
//           <span>LeadSpark Intelligence Platform</span>
//           <span className="flex items-center gap-1.5">
//             <Shield size={11} /> Secure workspace
//           </span>
//         </div>
//       </div>

//       <motion.div
//         animate={{ y: [0, -12, 0] }}
//         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute -left-8 top-24 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#172238] p-3 shadow-xl lg:flex"
//       >
//         <div className="rounded-lg bg-emerald-500/15 p-2 text-emerald-400">
//           <CheckCircle2 size={20} />
//         </div>
//         <div>
//           <p className="text-xs font-bold text-white">Lead Qualified</p>
//           <p className="text-[10px] text-slate-400">High potential prospect</p>
//         </div>
//       </motion.div>

//       <motion.div
//         animate={{ y: [0, 12, 0] }}
//         transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute -right-7 bottom-24 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#172238] p-3 shadow-xl lg:flex"
//       >
//         <div className="rounded-lg bg-violet-500/15 p-2 text-violet-400">
//           <Sparkles size={20} />
//         </div>
//         <div>
//           <p className="text-xs font-bold text-white">AI Powered</p>
//           <p className="text-[10px] text-slate-400">Smarter outreach</p>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// };

// export const LandingPage = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(0);

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <div className="min-h-screen overflow-hidden bg-[#080F20] font-sans text-white selection:bg-blue-500/30 selection:text-white">
//       {/* NAVBAR */}
//       <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080F20]/85 backdrop-blur-2xl">
//         <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
//           <Link
//             to="/"
//             onClick={closeMenu}
//             className="group flex items-center gap-3"
//           >
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-violet-600 shadow-lg shadow-blue-500/25 transition-transform group-hover:rotate-6">
//               <Zap size={24} fill="white" />
//             </div>
//             <div>
//               <span className="block text-xl font-extrabold tracking-tight text-white">
//                 Lead<span className="text-blue-400">Spark</span>
//               </span>
//               <span className="text-[9px] font-bold uppercase tracking-[3px] text-slate-500">
//                 Lead Intelligence
//               </span>
//             </div>
//           </Link>

//           <nav className="hidden items-center gap-8 md:flex">
//             {[
//               ["Features", "#features"],
//               ["How It Works", "#workflow"],
//               ["Pricing", "#pricing"],
//               ["FAQ", "#faq"],
//             ].map(([name, href]) => (
//               <a
//                 key={name}
//                 href={href}
//                 className="text-xs font-semibold text-slate-400 transition-colors hover:text-white"
//               >
//                 {name}
//               </a>
//             ))}
//           </nav>

//           <div className="hidden items-center gap-4 md:flex">
//             <Link
//               to="/login"
//               className="text-xs font-semibold text-slate-300 transition-colors hover:text-white"
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/register"
//               className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:shadow-blue-500/40"
//             >
//               Get Started{" "}
//               <ArrowRight
//                 size={15}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>
//           </div>

//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="rounded-xl border border-white/10 p-2 text-white md:hidden"
//             aria-label="Toggle navigation"
//           >
//             {menuOpen ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>

//         <AnimatePresence>
//           {menuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               className="overflow-hidden border-t border-white/10 bg-[#0D172A] md:hidden"
//             >
//               <nav className="flex flex-col gap-1 px-5 py-4">
//                 {[
//                   ["Features", "#features"],
//                   ["How It Works", "#workflow"],
//                   ["Pricing", "#pricing"],
//                   ["FAQ", "#faq"],
//                 ].map(([name, href]) => (
//                   <a
//                     key={name}
//                     href={href}
//                     onClick={closeMenu}
//                     className="rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/5"
//                   >
//                     {name}
//                   </a>
//                 ))}
//                 <Link
//                   to="/login"
//                   onClick={closeMenu}
//                   className="rounded-lg px-3 py-3 text-sm text-slate-300"
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/register"
//                   onClick={closeMenu}
//                   className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-bold"
//                 >
//                   Get Started <ArrowRight className="ml-1 inline" size={15} />
//                 </Link>
//               </nav>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </header>

//       {/* HERO */}
//       <section className="relative isolate overflow-hidden pb-24 pt-20 sm:pt-28">
//         <div className="pointer-events-none absolute inset-0 -z-10">
//           <div className="absolute left-1/2 top-[-300px] h-[600px] w-[850px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]" />
//           <motion.div
//             animate={{ x: [0, 50, -30, 0], y: [0, 30, -20, 0] }}
//             transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -left-48 top-52 h-[400px] w-[400px] rounded-full bg-violet-600/15 blur-[120px]"
//           />
//           <motion.div
//             animate={{ x: [0, -50, 30, 0], y: [0, -30, 30, 0] }}
//             transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -right-48 top-72 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]"
//           />
//           <div
//             className="absolute inset-0 opacity-[0.12]"
//             style={{
//               backgroundImage:
//                 "linear-gradient(rgba(148,163,184,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.2) 1px, transparent 1px)",
//               backgroundSize: "55px 55px",
//               maskImage: "linear-gradient(to bottom, black, transparent 85%)",
//             }}
//           />
//         </div>

//         <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//           >
//             <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-blue-300 sm:text-xs">
//               <Sparkles size={14} className="animate-pulse" />
//               Intelligent Lead Generation Platform
//               <span className="rounded-full bg-blue-400/20 px-2 py-0.5 text-[9px] text-blue-200">
//                 AI POWERED
//               </span>
//             </div>
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 35 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.1 }}
//             className="mx-auto mt-8 max-w-5xl text-4xl font-black leading-[1.13] tracking-tight sm:text-6xl lg:text-7xl"
//           >
//             Find Businesses That
//             <br className="hidden sm:block" />
//             <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
//               Need Your Website.
//             </span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.25 }}
//             className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base"
//           >
//             Stop searching blindly for clients. Discover businesses, identify
//             website opportunities, qualify potential leads and generate
//             personalized AI-powered outreach — all in one platform.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="mt-9 flex flex-col justify-center gap-4 sm:flex-row"
//           >
//             <Link
//               to="/register"
//               className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition-all hover:-translate-y-1 hover:shadow-blue-500/40"
//             >
//               Start Free Discovery
//               <ArrowRight
//                 size={18}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>
//             <Link
//               to="/login"
//               className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-4 text-sm font-bold text-white backdrop-blur transition-all hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.08]"
//             >
//               <Play size={16} className="fill-blue-400 text-blue-400" />
//               Explore Dashboard
//             </Link>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//             className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[11px] font-medium text-slate-400"
//           >
//             {[
//               "Google Places Discovery",
//               "Smart Website Detection",
//               "AI-Powered Outreach",
//             ].map((item) => (
//               <span key={item} className="flex items-center gap-2">
//                 <CheckCircle2 size={14} className="text-emerald-400" />
//                 {item}
//               </span>
//             ))}
//           </motion.div>

//           <DashboardPreview />
//         </div>
//       </section>

//       {/* TRUST STRIP */}
//       <section className="border-y border-white/[0.07] bg-white/[0.025] py-8">
//         <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-5 text-center sm:justify-between sm:px-8">
//           {[
//             [Database, "Real Business Data"],
//             [Bot, "AI-Powered Intelligence"],
//             [ShieldCheck, "Smart Qualification"],
//             [Download, "Easy Data Export"],
//           ].map(([Icon, label]) => (
//             <div
//               key={label}
//               className="flex items-center gap-2 text-xs font-semibold text-slate-400"
//             >
//               <Icon size={17} className="text-blue-400" />
//               {label}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="relative py-24 sm:py-28">
//         <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
//         <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-400">
//               Powerful Features
//             </span>
//             <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
//               Everything You Need to
//               <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
//                 Find Better Clients.
//               </span>
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
//               A complete lead generation toolkit designed to help freelancers
//               and agencies discover opportunities and grow faster.
//             </p>
//           </Reveal>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.1 }}
//             className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
//           >
//             {features.map((feature, index) => {
//               const Icon = feature.icon;
//               return (
//                 <motion.div
//                   key={feature.title}
//                   variants={fadeUp}
//                   transition={{ duration: 0.55 }}
//                   whileHover={{ y: -9, scale: 1.015 }}
//                   className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-white/[0.015] p-7 transition-all duration-300 hover:border-blue-400/30 hover:shadow-xl hover:shadow-blue-950/30"
//                 >
//                   <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-blue-500/0 blur-3xl transition-all duration-500 group-hover:bg-blue-500/15" />
//                   <div
//                     className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${colorStyles[feature.color]}`}
//                   >
//                     <Icon size={25} />
//                   </div>
//                   <h3 className="relative mt-6 text-lg font-bold text-white">
//                     {feature.title}
//                   </h3>
//                   <p className="relative mt-3 text-xs leading-7 text-slate-400 sm:text-sm">
//                     {feature.description}
//                   </p>
//                   <div className="relative mt-6 flex items-center gap-2 text-xs font-bold text-blue-400 opacity-70 transition-all group-hover:gap-3 group-hover:opacity-100">
//                     Explore capability <ArrowRight size={14} />
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         </div>
//       </section>

//       {/* HIGHLIGHT BANNER */}
//       <section className="px-5 py-12 sm:px-8">
//         <Reveal>
//           <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 p-8 sm:p-14">
//             <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border-[45px] border-white/[0.07]" />
//             <div className="absolute -bottom-40 right-1/3 h-80 w-80 rounded-full bg-cyan-300/10 blur-[80px]" />
//             <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
//               <div className="max-w-2xl">
//                 <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-blue-100">
//                   <Zap size={13} /> Work smarter, not harder
//                 </div>
//                 <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">
//                   Your Next Client Is
//                   <br className="hidden sm:block" /> Out There. Find Them.
//                 </h2>
//                 <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/80">
//                   Turn business discovery into a repeatable client acquisition
//                   workflow with intelligent tools built for modern web
//                   professionals.
//                 </p>
//               </div>
//               <Link
//                 to="/register"
//                 className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-blue-700 shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
//               >
//                 Get Started Now{" "}
//                 <ArrowRight
//                   size={17}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* WORKFLOW */}
//       <section
//         id="workflow"
//         className="relative overflow-hidden py-24 sm:py-28"
//       >
//         <div className="absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />
//         <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-400">
//               Simple Workflow
//             </span>
//             <h2 className="mt-5 text-3xl font-black sm:text-5xl">
//               From Search to
//               <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
//                 {" "}
//                 Success.
//               </span>
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-400">
//               Four simple steps to discover, qualify and approach your next
//               potential client.
//             </p>
//           </Reveal>

//           <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             <div className="absolute left-[12%] right-[12%] top-11 hidden h-px bg-gradient-to-r from-blue-500/0 via-blue-500/40 to-violet-500/0 lg:block" />
//             {workflow.map((step, index) => {
//               const Icon = step.icon;
//               return (
//                 <Reveal key={step.number} delay={index * 0.12}>
//                   <motion.div
//                     whileHover={{ y: -8 }}
//                     className="relative h-full rounded-2xl border border-white/[0.08] bg-[#101A2D] p-7 transition-colors hover:border-blue-400/30"
//                   >
//                     <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-[#101A2D] text-blue-400 shadow-lg shadow-blue-500/10">
//                       <Icon size={25} />
//                     </div>
//                     <span className="mt-7 block text-xs font-black tracking-[2px] text-blue-400">
//                       STEP {step.number}
//                     </span>
//                     <h3 className="mt-3 text-lg font-bold text-white">
//                       {step.title}
//                     </h3>
//                     <p className="mt-3 text-xs leading-7 text-slate-400 sm:text-sm">
//                       {step.description}
//                     </p>
//                     {index !== 3 && (
//                       <ArrowRight
//                         className="absolute right-6 top-9 hidden text-slate-600 lg:block"
//                         size={19}
//                       />
//                     )}
//                   </motion.div>
//                 </Reveal>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* AI SECTION */}
//       <section className="border-y border-white/[0.06] bg-[#0C1628] py-24">
//         <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
//           <Reveal>
//             <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-violet-400">
//               <Sparkles size={15} /> AI Intelligence
//             </span>
//             <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
//               More Than Leads.
//               <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
//                 A Smarter Sales Partner.
//               </span>
//             </h2>
//             <p className="mt-6 text-sm leading-8 text-slate-400">
//               Your AI sales strategist helps turn discovered businesses into
//               actionable opportunities. Analyze prospects, develop personalized
//               pitches and prepare for client conversations.
//             </p>
//             <div className="mt-8 space-y-4">
//               {[
//                 "Analyze your real business leads",
//                 "Generate personalized outreach messages",
//                 "Develop website proposal strategies",
//                 "Prepare responses to client objections",
//               ].map((item) => (
//                 <div
//                   key={item}
//                   className="flex items-center gap-3 text-sm text-slate-300"
//                 >
//                   <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
//                     <Check size={13} />
//                   </span>
//                   {item}
//                 </div>
//               ))}
//             </div>
//             <Link
//               to="/register"
//               className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-1"
//             >
//               Discover AI Features{" "}
//               <ArrowRight
//                 size={16}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>
//           </Reveal>

//           <Reveal delay={0.15}>
//             <motion.div
//               animate={{ y: [0, -8, 0] }}
//               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//               className="relative rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 via-[#111D34] to-blue-500/10 p-5 shadow-2xl shadow-violet-950/20 sm:p-8"
//             >
//               <div className="absolute -inset-2 -z-10 rounded-3xl bg-violet-500/10 blur-2xl" />
//               <div className="flex items-center gap-3 border-b border-white/10 pb-5">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600">
//                   <Bot size={23} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-white">
//                     LeadSpark AI Assistant
//                   </p>
//                   <p className="mt-1 flex items-center gap-1.5 text-[10px] text-emerald-400">
//                     <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{" "}
//                     AI Assistant
//                   </p>
//                 </div>
//                 <Sparkles className="ml-auto text-violet-400" size={19} />
//               </div>

//               <div className="space-y-5 py-6">
//                 <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm border border-blue-400/20 bg-blue-500/15 p-4">
//                   <p className="text-xs leading-6 text-blue-100">
//                     How can I approach a dental clinic that doesn't have a
//                     website?
//                   </p>
//                 </div>

//                 <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] p-4">
//                   <div className="mb-3 flex items-center gap-2 text-violet-300">
//                     <Sparkles size={13} />
//                     <span className="text-[10px] font-bold">
//                       AI SALES STRATEGIST
//                     </span>
//                   </div>
//                   <p className="text-xs leading-7 text-slate-300">
//                     A dental clinic could benefit from a professional website
//                     that helps patients discover services and book appointments.
//                   </p>
//                   <div className="mt-4 space-y-2">
//                     {[
//                       "Professional clinic website",
//                       "Online appointment booking",
//                       "Services and treatment pages",
//                       "Google-friendly local SEO",
//                     ].map((item) => (
//                       <div
//                         key={item}
//                         className="flex items-center gap-2 text-[11px] text-slate-400"
//                       >
//                         <CheckCircle2 size={13} className="text-emerald-400" />
//                         {item}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-4">
//                 <span className="text-xs text-slate-500">
//                   Ask your AI sales assistant...
//                 </span>
//                 <Send className="ml-auto text-blue-400" size={17} />
//               </div>
//               <p className="mt-3 text-center text-[9px] text-slate-500">
//                 Illustrative conversation preview
//               </p>
//             </motion.div>
//           </Reveal>
//         </div>
//       </section>

//       {/* PRICING */}
//       <section id="pricing" className="relative py-24 sm:py-28">
//         <div className="absolute left-1/2 top-0 -z-10 h-96 w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[130px]" />
//         <div className="mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-400">
//               Simple Pricing
//             </span>
//             <h2 className="mt-5 text-3xl font-black sm:text-5xl">
//               Plans That Grow
//               <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
//                 With Your Business.
//               </span>
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-400">
//               Choose a plan that matches your lead generation requirements.
//             </p>
//           </Reveal>

//           <div className="mx-auto grid max-w-6xl items-stretch gap-6 md:grid-cols-3">
//             {plans.map((plan, index) => (
//               <Reveal key={plan.name} delay={index * 0.12}>
//                 <motion.div
//                   whileHover={{ y: -8 }}
//                   className={`relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300 ${
//                     plan.popular
//                       ? "border-2 border-blue-500 bg-gradient-to-b from-blue-500/15 to-[#111A2D] shadow-2xl shadow-blue-950/40"
//                       : "border border-white/10 bg-white/[0.035] hover:border-white/20"
//                   }`}
//                 >
//                   {plan.popular && (
//                     <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-lg">
//                       Most Popular
//                     </span>
//                   )}
//                   <span
//                     className={`text-xs font-bold uppercase tracking-[2px] ${plan.popular ? "text-blue-400" : "text-slate-400"}`}
//                   >
//                     {plan.name}
//                   </span>
//                   <div className="mt-5 flex items-baseline gap-1">
//                     <span className="text-5xl font-black text-white">
//                       ${plan.price}
//                     </span>
//                     <span className="text-xs text-slate-500">/ month</span>
//                   </div>
//                   <p className="mt-3 text-xs text-slate-400">
//                     {plan.description}
//                   </p>

//                   <div className="my-7 h-px bg-white/10" />

//                   <p className="mb-5 text-xs font-bold text-white">
//                     What's included
//                   </p>
//                   <ul className="flex-1 space-y-4">
//                     {plan.features.map((item) => (
//                       <li
//                         key={item}
//                         className="flex items-start gap-3 text-xs leading-5 text-slate-300"
//                       >
//                         <CheckCircle2
//                           size={16}
//                           className="mt-0.5 shrink-0 text-emerald-400"
//                         />
//                         {item}
//                       </li>
//                     ))}
//                   </ul>

//                   <Link
//                     to="/register"
//                     className={`mt-9 flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold transition-all hover:-translate-y-0.5 ${
//                       plan.popular
//                         ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
//                         : "border border-white/10 bg-white/[0.05] text-white hover:bg-white/10"
//                     }`}
//                   >
//                     {plan.name === "Agency"
//                       ? "Contact Sales"
//                       : plan.popular
//                         ? "Start Pro Trial"
//                         : "Get Started"}
//                     <ArrowRight size={15} />
//                   </Link>
//                 </motion.div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ */}
//       <section
//         id="faq"
//         className="border-y border-white/[0.06] bg-[#0C1628] py-24"
//       >
//         <div className="mx-auto max-w-4xl px-5 sm:px-8">
//           <Reveal className="mb-14 text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-400">
//               Got Questions?
//             </span>
//             <h2 className="mt-5 text-3xl font-black sm:text-5xl">
//               Frequently Asked
//               <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
//                 Questions.
//               </span>
//             </h2>
//             <p className="mt-4 text-sm text-slate-400">
//               Everything you need to know about LeadSpark.
//             </p>
//           </Reveal>

//           <div className="space-y-3">
//             {faqs.map((faq, index) => (
//               <Reveal key={faq.question} delay={index * 0.06}>
//                 <div
//                   className={`overflow-hidden rounded-xl border transition-all duration-300 ${
//                     activeFaq === index
//                       ? "border-blue-400/30 bg-blue-500/[0.06]"
//                       : "border-white/[0.08] bg-white/[0.025]"
//                   }`}
//                 >
//                   <button
//                     onClick={() =>
//                       setActiveFaq(activeFaq === index ? -1 : index)
//                     }
//                     aria-expanded={activeFaq === index}
//                     className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
//                   >
//                     <span className="text-sm font-bold text-white">
//                       {faq.question}
//                     </span>
//                     <motion.span
//                       animate={{ rotate: activeFaq === index ? 180 : 0 }}
//                       className="shrink-0 text-blue-400"
//                     >
//                       <ChevronDown size={20} />
//                     </motion.span>
//                   </button>
//                   <AnimatePresence initial={false}>
//                     {activeFaq === index && (
//                       <motion.div
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.3 }}
//                         className="overflow-hidden"
//                       >
//                         <p className="px-5 pb-6 text-xs leading-7 text-slate-400 sm:px-6 sm:text-sm">
//                           {faq.answer}
//                         </p>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="px-5 py-24 sm:px-8 sm:py-28">
//         <Reveal>
//           <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#142B54] via-[#172B5A] to-[#291B55] px-6 py-16 text-center sm:px-12">
//             <div className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
//             <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-violet-500/20 blur-[110px]" />
//             <div className="relative">
//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-blue-300 shadow-xl backdrop-blur">
//                 <Rocket size={30} />
//               </div>
//               <h2 className="mx-auto mt-8 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
//                 Ready to Find Your
//                 <span className="block bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
//                   Next Big Opportunity?
//                 </span>
//               </h2>
//               <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100/70">
//                 Start discovering potential clients and build a smarter approach
//                 to growing your web design business.
//               </p>
//               <Link
//                 to="/register"
//                 className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-extrabold text-blue-700 shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
//               >
//                 Start Your Journey{" "}
//                 <ArrowRight
//                   size={17}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>
//               <p className="mt-5 text-[10px] text-blue-200/60">
//                 Discover smarter. Qualify better. Grow faster.
//               </p>
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* FOOTER */}
//       <footer className="border-t border-white/[0.08] bg-[#060B16] py-12">
//         <div className="mx-auto max-w-7xl px-5 sm:px-8">
//           <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
//             <div>
//               <Link to="/" className="inline-flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-violet-600 text-white">
//                   <Zap size={22} fill="white" />
//                 </div>
//                 <span className="text-xl font-extrabold">
//                   Lead<span className="text-blue-400">Spark</span>
//                 </span>
//               </Link>
//               <p className="mt-5 max-w-sm text-xs leading-7 text-slate-500">
//                 Intelligent lead discovery and AI-powered prospecting for web
//                 agencies, freelancers and digital professionals.
//               </p>
//             </div>

//             <div>
//               <h4 className="mb-5 text-xs font-bold uppercase tracking-[2px] text-white">
//                 Explore
//               </h4>
//               <div className="space-y-3 text-xs text-slate-400">
//                 <a
//                   href="#features"
//                   className="block transition-colors hover:text-blue-400"
//                 >
//                   Features
//                 </a>
//                 <a
//                   href="#workflow"
//                   className="block transition-colors hover:text-blue-400"
//                 >
//                   How It Works
//                 </a>
//                 <a
//                   href="#pricing"
//                   className="block transition-colors hover:text-blue-400"
//                 >
//                   Pricing
//                 </a>
//                 <a
//                   href="#faq"
//                   className="block transition-colors hover:text-blue-400"
//                 >
//                   FAQ
//                 </a>
//               </div>
//             </div>

//             <div>
//               <h4 className="mb-5 text-xs font-bold uppercase tracking-[2px] text-white">
//                 Account & Support
//               </h4>
//               <div className="space-y-3 text-xs text-slate-400">
//                 <Link
//                   to="/login"
//                   className="block transition-colors hover:text-blue-400"
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/register"
//                   className="block transition-colors hover:text-blue-400"
//                 >
//                   Create Account
//                 </Link>
//                 <a
//                   href="mailto:support@leadspark.com"
//                   className="block transition-colors hover:text-blue-400"
//                 >
//                   Contact Support
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-7 text-center text-[10px] text-slate-600 sm:flex-row">
//             <p>© 2026 LeadSpark. All rights reserved.</p>
//             <p>
//               Built for smarter business growth.{" "}
//               <span className="text-blue-400">✦</span>
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Zap,
//   ArrowRight,
//   Sparkles,
//   CheckCircle2,
//   Globe2,
//   Compass,
//   TrendingUp,
//   Bot,
//   Mail,
//   Download,
//   Menu,
//   X,
//   Target,
//   Search,
//   WandSparkles,
//   Rocket,
//   ChevronDown,
//   Database,
//   ShieldCheck,
//   Building2,
//   Star,
//   BarChart3,
//   MousePointer2,
//   Send,
//   Layers,
//   Clock3,
//   Phone,
//   MapPin,
// } from "lucide-react";

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.65, ease: "easeOut" },
//   },
// };

// const stagger = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.12 } },
// };

// const features = [
//   {
//     icon: Globe2,
//     title: "Precise Website Detection",
//     description:
//       "Automatically separates businesses into Website Found, No Website Listed, Unverified and Unreachable statuses.",
//     color: "blue",
//   },
//   {
//     icon: Compass,
//     title: "Google Places Discovery",
//     description:
//       "Discover businesses worldwide by keyword, country and dynamically selected cities using Google Places data.",
//     color: "violet",
//   },
//   {
//     icon: TrendingUp,
//     title: "Lead Quality Scoring",
//     description:
//       "Identify valuable prospects with intelligent 0–100 scoring based on reviews, customer activity and contact details.",
//     color: "emerald",
//   },
//   {
//     icon: Bot,
//     title: "Gemini AI Sales Strategist",
//     description:
//       "Get AI assistance grounded in your real leads. Discover sales angles, pricing strategies and objection responses.",
//     color: "purple",
//   },
//   {
//     icon: Mail,
//     title: "Multi-Channel Outreach",
//     description:
//       "Generate personalized cold emails, WhatsApp messages, Instagram DMs and Facebook Messenger pitches.",
//     color: "pink",
//   },
//   {
//     icon: Download,
//     title: "Professional CSV Export",
//     description:
//       "Export selected or filtered leads with UTF-8 BOM encoding for Excel, Google Sheets and CRM applications.",
//     color: "orange",
//   },
// ];

// const workflow = [
//   {
//     number: "01",
//     icon: Target,
//     title: "Select Your Target Market",
//     description:
//       "Choose your country, city and business niche. Find restaurants, dentists, agencies and more.",
//   },
//   {
//     number: "02",
//     icon: Search,
//     title: "Discover Qualified Leads",
//     description:
//       "Search businesses and filter those without a listed website to find potential opportunities.",
//   },
//   {
//     number: "03",
//     icon: WandSparkles,
//     title: "Generate AI Pitches",
//     description:
//       "Create personalized website proposals, sales strategies and outreach messages.",
//   },
//   {
//     number: "04",
//     icon: Rocket,
//     title: "Convert Into Clients",
//     description:
//       "Organize prospects, follow up and manage your lead pipeline from discovery to conversion.",
//   },
// ];

// const plans = [
//   {
//     name: "Freelancer",
//     price: "29",
//     description: "Perfect for solo web designers.",
//     features: [
//       "250 Lead Searches / mo",
//       "Website Status Detection",
//       "CSV Data Export",
//       "Standard Support",
//     ],
//   },
//   {
//     name: "Professional",
//     price: "79",
//     description: "For growing design agencies.",
//     popular: true,
//     features: [
//       "1,500 Lead Searches / mo",
//       "AI Lead Analysis & Blueprints",
//       "Multi-Channel Outreach Generator",
//       "Priority Support Tickets",
//     ],
//   },
//   {
//     name: "Agency",
//     price: "149",
//     description: "For scale teams & high volume.",
//     features: [
//       "Unlimited Searches",
//       "Custom Tagging & Notes",
//       "Dedicated Account Manager",
//       "Custom API Access",
//     ],
//   },
// ];

// const faqs = [
//   {
//     question: "Where does LeadSpark source business data?",
//     answer:
//       "LeadSpark queries Google Places Platform and related location services to discover business listings. Data availability and coverage depend on the selected location and Google API results.",
//   },
//   {
//     question: "How does website detection work?",
//     answer:
//       "LeadSpark checks whether an official website URL is associated with a business profile. Businesses without a listed URL are classified as No Website Listed. This does not necessarily mean that the business has no website.",
//   },
//   {
//     question: "Can I export leads to Excel or my CRM?",
//     answer:
//       "Yes! Selected or filtered leads can be downloaded as CSV files with UTF-8 BOM encoding for compatibility with Excel, Google Sheets and supported CRM tools.",
//   },
//   {
//     question: "How does the Gemini AI assistant help?",
//     answer:
//       "The AI assistant can help analyze available leads, suggest sales approaches, create outreach messages, recommend website features and help answer client objections.",
//   },
//   {
//     question: "Who should use LeadSpark?",
//     answer:
//       "LeadSpark is designed for freelance web developers, web design agencies, digital marketing professionals and sales teams looking for potential business clients.",
//   },
// ];

// const colorStyles = {
//   blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
//   violet:
//     "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
//   emerald:
//     "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
//   purple:
//     "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
//   pink: "bg-pink-50 text-pink-600 group-hover:bg-pink-600 group-hover:text-white",
//   orange:
//     "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
// };

// const Reveal = ({ children, className = "", delay = 0 }) => (
//   <motion.div
//     variants={fadeUp}
//     initial="hidden"
//     whileInView="visible"
//     viewport={{ once: true, amount: 0.15 }}
//     transition={{ delay }}
//     className={className}
//   >
//     {children}
//   </motion.div>
// );

// export const LandingPage = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(0);

//   const closeMenu = () => setMenuOpen(false);

//   const scrollToSection = (event, id) => {
//     event.preventDefault();
//     closeMenu();

//     const section = document.getElementById(id);
//     if (section) {
//       section.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     }
//   };

//   const navigation = [
//     ["Home", "home"],
//     ["Features", "features"],
//     ["How It Works", "workflow"],
//     ["Pricing", "pricing"],
//     ["FAQ", "faq"],
//   ];

//   return (
//     <div className="min-h-screen overflow-hidden bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-700">
//       {/* NAVBAR */}
//       {/* <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 shadow-sm shadow-slate-200/20 backdrop-blur-2xl">
//         <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
//           <Link
//             to="/"
//             onClick={closeMenu}
//             className="group flex items-center gap-3"
//           >
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-500/20 transition-transform group-hover:rotate-6">
//               <Zap size={24} fill="white" />
//             </div>
//             <div>
//               <span className="block text-xl font-extrabold tracking-tight text-slate-900">
//                 Lead<span className="text-blue-600">Spark</span>
//               </span>
//               <span className="text-[9px] font-bold uppercase tracking-[3px] text-slate-400">
//                 Lead Intelligence
//               </span>
//             </div>
//           </Link>

//           <nav className="hidden items-center gap-8 md:flex">
//             {navigation.map(([name, id]) => (
//               <a
//                 key={id}
//                 href={`#${id}`}
//                 onClick={(e) => scrollToSection(e, id)}
//                 className="text-xs font-bold text-slate-500 transition-colors hover:text-blue-600"
//               >
//                 {name}
//               </a>
//             ))}
//           </nav>

//           <div className="hidden items-center gap-4 md:flex">
//             <Link
//               to="/login"
//               className="px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:text-blue-600"
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/register"
//               className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:shadow-blue-500/30"
//             >
//               Get Started
//               <ArrowRight
//                 size={15}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>
//           </div>

//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 md:hidden"
//             aria-label="Toggle navigation"
//           >
//             {menuOpen ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>

//         <AnimatePresence>
//           {menuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
//             >
//               <nav className="flex flex-col gap-1 px-5 py-4">
//                 {navigation.map(([name, id]) => (
//                   <a
//                     key={id}
//                     href={`#${id}`}
//                     onClick={(e) => scrollToSection(e, id)}
//                     className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-600"
//                   >
//                     {name}
//                   </a>
//                 ))}
//                 <Link
//                   to="/login"
//                   onClick={closeMenu}
//                   className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-600"
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/register"
//                   onClick={closeMenu}
//                   className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white"
//                 >
//                   Get Started <ArrowRight className="ml-1 inline" size={15} />
//                 </Link>
//               </nav>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </header> */}

//       <header className="sticky top-0 z-50 border-b border-blue-100/70 bg-white/80 shadow-[0_4px_30px_rgba(37,99,235,0.06)] backdrop-blur-2xl">
//         <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
//           {/* Logo */}
//           <Link
//             to="/"
//             onClick={closeMenu}
//             className="group relative flex shrink-0 items-center gap-3"
//           >
//             <div className="absolute -inset-2 rounded-2xl bg-blue-100/0 blur-xl transition-all duration-500 group-hover:bg-blue-100/80" />

//             <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/25 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110">
//               <Zap
//                 size={25}
//                 fill="white"
//                 strokeWidth={2.5}
//                 className="transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
//             </div>

//             <div className="relative">
//               <span className="block text-[22px] font-black leading-none tracking-tight text-slate-900">
//                 Lead
//                 <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
//                   Spark
//                 </span>
//               </span>
//               <span className="mt-1.5 block text-[9px] font-bold uppercase tracking-[3.2px] text-slate-400">
//                 Lead Intelligence
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden items-center gap-1 rounded-full border border-slate-100 bg-slate-50/80 p-1.5 md:flex">
//             {navigation.map(([name, id]) => (
//               <a
//                 key={id}
//                 href={`#${id}`}
//                 onClick={(e) => scrollToSection(e, id)}
//                 className="group relative rounded-full px-4 py-2.5 text-[12px] font-bold text-slate-600 transition-all duration-300 hover:bg-white hover:text-blue-600 hover:shadow-sm"
//               >
//                 {name}
//                 <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300 group-hover:w-5" />
//               </a>
//             ))}
//           </nav>

//           {/* Desktop Actions */}
//           <div className="hidden items-center gap-3 md:flex">
//             <Link
//               to="/login"
//               className="rounded-xl px-4 py-3 text-[12px] font-bold text-slate-600 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600"
//             >
//               Sign In
//             </Link>

//             <Link
//               to="/register"
//               className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3.5 text-[12px] font-extrabold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0"
//             >
//               <span className="absolute inset-0 translate-y-full bg-white/15 transition-transform duration-300 group-hover:translate-y-0" />
//               <span className="relative">Get Started</span>
//               <ArrowRight
//                 size={15}
//                 className="relative transition-transform duration-300 group-hover:translate-x-1"
//               />
//             </Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-white text-slate-700 shadow-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 active:scale-95 md:hidden"
//             aria-label="Toggle navigation"
//             aria-expanded={menuOpen}
//           >
//             <AnimatePresence mode="wait" initial={false}>
//               <motion.span
//                 key={menuOpen ? "close" : "menu"}
//                 initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
//                 animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                 exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
//                 transition={{ duration: 0.18 }}
//               >
//                 {menuOpen ? <X size={22} /> : <Menu size={22} />}
//               </motion.span>
//             </AnimatePresence>
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         <AnimatePresence>
//           {menuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               className="overflow-hidden border-t border-blue-100/70 bg-white/95 shadow-xl shadow-blue-900/5 backdrop-blur-xl md:hidden"
//             >
//               <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8">
//                 {navigation.map(([name, id], index) => (
//                   <motion.a
//                     key={id}
//                     href={`#${id}`}
//                     onClick={(e) => scrollToSection(e, id)}
//                     initial={{ opacity: 0, x: -15 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.06 }}
//                     className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold text-slate-600 transition-all duration-200 hover:bg-blue-50 hover:pl-6 hover:text-blue-600"
//                   >
//                     {name}
//                     <ArrowRight
//                       size={15}
//                       className="opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
//                     />
//                   </motion.a>
//                 ))}

//                 <div className="my-2 border-t border-slate-100" />

//                 <Link
//                   to="/login"
//                   onClick={closeMenu}
//                   className="rounded-xl px-4 py-3.5 text-sm font-bold text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
//                 >
//                   Sign In
//                 </Link>

//                 <Link
//                   to="/register"
//                   onClick={closeMenu}
//                   className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98]"
//                 >
//                   Get Started
//                   <ArrowRight size={16} />
//                 </Link>

//                 <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
//                   Find leads. Grow your business.
//                 </p>
//               </nav>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </header>

//       {/* HERO */}
//       <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#F0F6FF] via-white to-white pb-24 pt-20 sm:pb-28 sm:pt-28">
//         {/* Animated background */}
//         <div className="pointer-events-none absolute inset-0 -z-10">
//           <div className="absolute left-1/2 top-[-250px] h-[650px] w-[850px] -translate-x-1/2 rounded-full bg-blue-200/40 blur-[120px]" />

//           <motion.div
//             animate={{ x: [0, 50, -30, 0], y: [0, 30, -20, 0] }}
//             transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -left-40 top-60 h-80 w-80 rounded-full bg-violet-200/50 blur-[100px]"
//           />

//           <motion.div
//             animate={{ x: [0, -40, 30, 0], y: [0, -25, 25, 0] }}
//             transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -right-40 top-48 h-96 w-96 rounded-full bg-cyan-200/40 blur-[110px]"
//           />

//           <div
//             className="absolute inset-0 opacity-[0.35]"
//             style={{
//               backgroundImage:
//                 "linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)",
//               backgroundSize: "55px 55px",
//               maskImage: "linear-gradient(to bottom, black, transparent 80%)",
//             }}
//           />
//         </div>

//         <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//           >
//             <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-blue-700 shadow-sm sm:text-xs">
//               <Sparkles size={15} className="text-violet-500" />
//               Intelligent Lead Generation Platform
//               <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[9px] text-blue-700">
//                 AI POWERED
//               </span>
//             </div>
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 35 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.1 }}
//             className="mx-auto mt-9 max-w-5xl text-4xl font-black leading-[1.13] tracking-tight text-slate-900 sm:text-6xl lg:text-[76px]"
//           >
//             Find Businesses That
//             <br className="hidden sm:block" />
//             <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
//               Need Your Website.
//             </span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.25 }}
//             className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-500 sm:text-base"
//           >
//             Stop searching blindly for clients. Discover businesses, identify
//             website opportunities, qualify potential leads and generate
//             personalized AI-powered outreach — all in one platform.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="mt-9 flex flex-col justify-center gap-4 sm:flex-row"
//           >
//             <Link
//               to="/register"
//               className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition-all hover:-translate-y-1 hover:shadow-blue-500/40"
//             >
//               Start Free Discovery
//               <ArrowRight
//                 size={18}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>

//             <Link
//               to="/login"
//               className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-700 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600 hover:shadow-lg"
//             >
//               <MousePointer2 size={17} className="text-blue-600" />
//               Explore Dashboard
//             </Link>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//             className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[11px] font-semibold text-slate-500"
//           >
//             {[
//               "Google Places Discovery",
//               "Smart Website Detection",
//               "AI-Powered Outreach",
//             ].map((item) => (
//               <span key={item} className="flex items-center gap-2">
//                 <CheckCircle2 size={15} className="text-emerald-500" />
//                 {item}
//               </span>
//             ))}
//           </motion.div>

//           {/* Decorative hero artwork - no fake dashboard */}
//           <div className="relative mx-auto mt-20 flex h-48 max-w-3xl items-center justify-center sm:mt-24 sm:h-56">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
//               className="absolute h-48 w-48 rounded-full border border-dashed border-blue-300/70 sm:h-56 sm:w-56"
//             />

//             <motion.div
//               animate={{ rotate: -360 }}
//               transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
//               className="absolute h-36 w-36 rounded-full border border-violet-200 sm:h-44 sm:w-44"
//             />

//             <motion.div
//               animate={{ scale: [1, 1.07, 1], rotate: [0, 5, 0] }}
//               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//               className="relative z-10 flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 text-white shadow-2xl shadow-blue-500/30 sm:h-28 sm:w-28"
//             >
//               <Zap size={48} fill="white" />
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
//               transition={{ duration: 4, repeat: Infinity }}
//               className="absolute left-[8%] top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-xl shadow-blue-100 sm:left-[17%]"
//             >
//               <Globe2 size={25} />
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
//               transition={{ duration: 4.5, repeat: Infinity }}
//               className="absolute right-[8%] top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-100 bg-white text-violet-600 shadow-xl shadow-violet-100 sm:right-[17%]"
//             >
//               <Bot size={25} />
//             </motion.div>

//             <motion.div
//               animate={{ x: [0, 8, 0] }}
//               transition={{ duration: 4, repeat: Infinity }}
//               className="absolute bottom-0 left-[20%] flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-500 shadow-lg"
//             >
//               <TrendingUp size={22} />
//             </motion.div>

//             <motion.div
//               animate={{ x: [0, -8, 0] }}
//               transition={{ duration: 4.5, repeat: Infinity }}
//               className="absolute bottom-0 right-[20%] flex h-12 w-12 items-center justify-center rounded-xl border border-amber-100 bg-white text-amber-500 shadow-lg"
//             >
//               <Target size={22} />
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, -7, 0] }}
//               transition={{ duration: 3.5, repeat: Infinity }}
//               className="absolute left-[1%] top-1/2 hidden rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-lg sm:block"
//             >
//               <span className="mr-2 text-blue-500">✦</span> Smart Discovery
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, 7, 0] }}
//               transition={{ duration: 3.8, repeat: Infinity }}
//               className="absolute right-[1%] top-1/2 hidden rounded-xl border border-violet-100 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-lg sm:block"
//             >
//               <span className="mr-2 text-violet-500">✦</span> AI Intelligence
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* TRUST STRIP */}
//       <section className="border-y border-slate-100 bg-slate-50/80 py-8">
//         <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-5 text-center sm:justify-between sm:px-8">
//           {[
//             [Database, "Real Business Data"],
//             [Bot, "AI-Powered Intelligence"],
//             [ShieldCheck, "Smart Qualification"],
//             [Download, "Easy Data Export"],
//           ].map(([Icon, label]) => (
//             <div
//               key={label}
//               className="flex items-center gap-2 text-xs font-bold text-slate-500"
//             >
//               <Icon size={18} className="text-blue-600" />
//               {label}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section
//         id="features"
//         className="scroll-mt-24 relative bg-white py-24 sm:py-28"
//       >
//         <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-[110px]" />

//         <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
//               Powerful Features
//             </span>
//             <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
//               Everything You Need to
//               <span className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
//                 Find Better Clients.
//               </span>
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
//               A complete lead generation toolkit designed to help freelancers
//               and agencies discover opportunities and grow faster.
//             </p>
//           </Reveal>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.1 }}
//             className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
//           >
//             {features.map((feature) => {
//               const Icon = feature.icon;
//               return (
//                 <motion.div
//                   key={feature.title}
//                   variants={fadeUp}
//                   whileHover={{ y: -9 }}
//                   className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60"
//                 >
//                   <div
//                     className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${colorStyles[feature.color]}`}
//                   >
//                     <Icon size={25} />
//                   </div>
//                   <h3 className="relative mt-6 text-lg font-bold text-slate-900">
//                     {feature.title}
//                   </h3>
//                   <p className="relative mt-3 text-xs leading-7 text-slate-500 sm:text-sm">
//                     {feature.description}
//                   </p>
//                   <div className="relative mt-6 flex items-center gap-2 text-xs font-bold text-blue-600 transition-all group-hover:gap-3">
//                     Explore capability <ArrowRight size={14} />
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         </div>
//       </section>

//       {/* HIGHLIGHT BANNER */}
//       <section className="px-5 py-12 sm:px-8">
//         <Reveal>
//           <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-8 shadow-xl shadow-blue-200 sm:p-14">
//             <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border-[45px] border-white/[0.10]" />
//             <div className="absolute -bottom-40 right-1/3 h-80 w-80 rounded-full bg-cyan-300/20 blur-[80px]" />

//             <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
//               <div className="max-w-2xl">
//                 <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
//                   <Zap size={13} /> Work smarter, not harder
//                 </div>
//                 <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">
//                   Your Next Client Is Out There. Find Them.
//                 </h2>
//                 <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100">
//                   Turn business discovery into a repeatable client acquisition
//                   workflow with intelligent tools built for modern web
//                   professionals.
//                 </p>
//               </div>

//               <Link
//                 to="/register"
//                 className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-blue-700 shadow-xl transition-all hover:-translate-y-1"
//               >
//                 Get Started Now
//                 <ArrowRight
//                   size={17}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* WORKFLOW */}
//       <section
//         id="workflow"
//         className="scroll-mt-24 relative overflow-hidden bg-[#F7FAFF] py-24 sm:py-28"
//       >
//         <div className="absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-violet-100/70 blur-[110px]" />

//         <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
//               Simple Workflow
//             </span>
//             <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-5xl">
//               From Search to
//               <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
//                 {" "}
//                 Success.
//               </span>
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-500">
//               Four simple steps to discover, qualify and approach your next
//               potential client.
//             </p>
//           </Reveal>

//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {workflow.map((step, index) => {
//               const Icon = step.icon;
//               return (
//                 <Reveal key={step.number} delay={index * 0.1}>
//                   <motion.div
//                     whileHover={{ y: -8 }}
//                     className="relative h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
//                   >
//                     <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
//                       <Icon size={25} />
//                     </div>
//                     <span className="mt-7 block text-xs font-black tracking-[2px] text-blue-600">
//                       STEP {step.number}
//                     </span>
//                     <h3 className="mt-3 text-lg font-bold text-slate-900">
//                       {step.title}
//                     </h3>
//                     <p className="mt-3 text-xs leading-7 text-slate-500 sm:text-sm">
//                       {step.description}
//                     </p>
//                   </motion.div>
//                 </Reveal>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* AI SECTION */}
//       <section className="border-y border-slate-100 bg-white py-24">
//         <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
//           <Reveal>
//             <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-violet-600">
//               <Sparkles size={15} /> AI Intelligence
//             </span>

//             <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
//               More Than Leads.
//               <span className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
//                 A Smarter Sales Partner.
//               </span>
//             </h2>

//             <p className="mt-6 text-sm leading-8 text-slate-500">
//               Your AI sales strategist helps turn discovered businesses into
//               actionable opportunities. Analyze prospects, develop personalized
//               pitches and prepare for client conversations.
//             </p>

//             <div className="mt-8 space-y-4">
//               {[
//                 "Analyze your real business leads",
//                 "Generate personalized outreach messages",
//                 "Develop website proposal strategies",
//                 "Prepare responses to client objections",
//               ].map((item) => (
//                 <div
//                   key={item}
//                   className="flex items-center gap-3 text-sm font-medium text-slate-700"
//                 >
//                   <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
//                     <CheckCircle2 size={15} />
//                   </span>
//                   {item}
//                 </div>
//               ))}
//             </div>

//             <Link
//               to="/register"
//               className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:-translate-y-1"
//             >
//               Discover AI Features
//               <ArrowRight
//                 size={16}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>
//           </Reveal>

//           <Reveal delay={0.15}>
//             <motion.div
//               animate={{ y: [0, -8, 0] }}
//               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//               className="relative rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-5 shadow-xl shadow-blue-100/60 sm:p-8"
//             >
//               <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-white">
//                   <Bot size={23} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-900">
//                     LeadSpark AI Assistant
//                   </p>
//                   <p className="mt-1 flex items-center gap-1.5 text-[10px] text-emerald-600">
//                     <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//                     AI Assistant
//                   </p>
//                 </div>
//                 <Sparkles className="ml-auto text-violet-500" size={19} />
//               </div>

//               <div className="space-y-5 py-6">
//                 <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm border border-blue-100 bg-blue-100/80 p-4">
//                   <p className="text-xs leading-6 text-blue-900">
//                     How can I approach a dental clinic that doesn't have a
//                     website?
//                   </p>
//                 </div>

//                 <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-4 shadow-sm">
//                   <div className="mb-3 flex items-center gap-2 text-violet-600">
//                     <Sparkles size={13} />
//                     <span className="text-[10px] font-bold">
//                       AI SALES STRATEGIST
//                     </span>
//                   </div>

//                   <p className="text-xs leading-7 text-slate-600">
//                     A dental clinic could benefit from a professional website
//                     that helps patients discover services and book appointments.
//                   </p>

//                   <div className="mt-4 space-y-2">
//                     {[
//                       "Professional clinic website",
//                       "Online appointment booking",
//                       "Services and treatment pages",
//                       "Google-friendly local SEO",
//                     ].map((item) => (
//                       <div
//                         key={item}
//                         className="flex items-center gap-2 text-[11px] font-medium text-slate-600"
//                       >
//                         <CheckCircle2 size={13} className="text-emerald-500" />
//                         {item}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4">
//                 <span className="text-xs text-slate-400">
//                   Ask your AI sales assistant...
//                 </span>
//                 <Send className="ml-auto text-blue-600" size={17} />
//               </div>
//               <p className="mt-3 text-center text-[9px] text-slate-400">
//                 Illustrative conversation preview
//               </p>
//             </motion.div>
//           </Reveal>
//         </div>
//       </section>

//       {/* PRICING */}
//       <section
//         id="pricing"
//         className="scroll-mt-24 relative bg-[#F7FAFF] py-24 sm:py-28"
//       >
//         <div className="absolute left-1/2 top-0 -z-10 h-96 w-[700px] -translate-x-1/2 rounded-full bg-blue-100/70 blur-[120px]" />

//         <div className="mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
//               Simple Pricing
//             </span>
//             <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-5xl">
//               Plans That Grow
//               <span className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
//                 With Your Business.
//               </span>
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-500">
//               Choose a plan that matches your lead generation requirements.
//             </p>
//           </Reveal>

//           <div className="mx-auto grid max-w-6xl items-stretch gap-6 md:grid-cols-3">
//             {plans.map((plan, index) => (
//               <Reveal key={plan.name} delay={index * 0.12}>
//                 <motion.div
//                   whileHover={{ y: -8 }}
//                   className={`relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300 ${
//                     plan.popular
//                       ? "border-2 border-blue-500 bg-white shadow-2xl shadow-blue-100"
//                       : "border border-slate-200 bg-white shadow-sm hover:border-blue-200 hover:shadow-xl"
//                   }`}
//                 >
//                   {plan.popular && (
//                     <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-lg">
//                       Most Popular
//                     </span>
//                   )}

//                   <span
//                     className={`text-xs font-bold uppercase tracking-[2px] ${plan.popular ? "text-blue-600" : "text-slate-500"}`}
//                   >
//                     {plan.name}
//                   </span>

//                   <div className="mt-5 flex items-baseline gap-1">
//                     <span className="text-5xl font-black text-slate-900">
//                       ${plan.price}
//                     </span>
//                     <span className="text-xs text-slate-400">/ month</span>
//                   </div>

//                   <p className="mt-3 text-xs text-slate-500">
//                     {plan.description}
//                   </p>

//                   <div className="my-7 h-px bg-slate-100" />

//                   <p className="mb-5 text-xs font-bold text-slate-900">
//                     What's included
//                   </p>

//                   <ul className="flex-1 space-y-4">
//                     {plan.features.map((item) => (
//                       <li
//                         key={item}
//                         className="flex items-start gap-3 text-xs leading-5 text-slate-600"
//                       >
//                         <CheckCircle2
//                           size={16}
//                           className="mt-0.5 shrink-0 text-emerald-500"
//                         />
//                         {item}
//                       </li>
//                     ))}
//                   </ul>

//                   <Link
//                     to="/register"
//                     className={`mt-9 flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold transition-all hover:-translate-y-0.5 ${
//                       plan.popular
//                         ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-200 hover:shadow-blue-300"
//                         : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
//                     }`}
//                   >
//                     {plan.name === "Agency"
//                       ? "Contact Sales"
//                       : plan.popular
//                         ? "Start Pro Trial"
//                         : "Get Started"}
//                     <ArrowRight size={15} />
//                   </Link>
//                 </motion.div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ */}
//       <section
//         id="faq"
//         className="scroll-mt-24 border-y border-slate-100 bg-white py-24"
//       >
//         <div className="mx-auto max-w-4xl px-5 sm:px-8">
//           <Reveal className="mb-14 text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
//               Got Questions?
//             </span>
//             <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-5xl">
//               Frequently Asked
//               <span className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
//                 Questions.
//               </span>
//             </h2>
//             <p className="mt-4 text-sm text-slate-500">
//               Everything you need to know about LeadSpark.
//             </p>
//           </Reveal>

//           <div className="space-y-3">
//             {faqs.map((faq, index) => (
//               <Reveal key={faq.question} delay={index * 0.06}>
//                 <div
//                   className={`overflow-hidden rounded-xl border transition-all duration-300 ${
//                     activeFaq === index
//                       ? "border-blue-200 bg-blue-50/70"
//                       : "border-slate-200 bg-white"
//                   }`}
//                 >
//                   <button
//                     onClick={() =>
//                       setActiveFaq(activeFaq === index ? -1 : index)
//                     }
//                     aria-expanded={activeFaq === index}
//                     className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
//                   >
//                     <span className="text-sm font-bold text-slate-900">
//                       {faq.question}
//                     </span>
//                     <motion.span
//                       animate={{ rotate: activeFaq === index ? 180 : 0 }}
//                       className="shrink-0 text-blue-600"
//                     >
//                       <ChevronDown size={20} />
//                     </motion.span>
//                   </button>

//                   <AnimatePresence initial={false}>
//                     {activeFaq === index && (
//                       <motion.div
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.3 }}
//                         className="overflow-hidden"
//                       >
//                         <p className="px-5 pb-6 text-xs leading-7 text-slate-500 sm:px-6 sm:text-sm">
//                           {faq.answer}
//                         </p>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="px-5 py-24 sm:px-8 sm:py-28">
//         <Reveal>
//           <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 px-6 py-16 text-center shadow-2xl shadow-blue-200 sm:px-12">
//             <div className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-cyan-300/20 blur-[100px]" />
//             <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-violet-300/30 blur-[110px]" />

//             <div className="relative">
//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white shadow-xl backdrop-blur">
//                 <Rocket size={30} />
//               </div>

//               <h2 className="mx-auto mt-8 max-w-3xl text-3xl font-black leading-tight text-white sm:text-5xl">
//                 Ready to Find Your
//                 <span className="block text-cyan-200">
//                   Next Big Opportunity?
//                 </span>
//               </h2>

//               <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100">
//                 Start discovering potential clients and build a smarter approach
//                 to growing your web design business.
//               </p>

//               <Link
//                 to="/register"
//                 className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-extrabold text-blue-700 shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
//               >
//                 Start Your Journey
//                 <ArrowRight
//                   size={17}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>

//               <p className="mt-5 text-[10px] text-blue-100">
//                 Discover smarter. Qualify better. Grow faster.
//               </p>
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* FOOTER */}
//       <footer className="border-t border-slate-200 bg-[#F8FAFF] py-12">
//         <div className="mx-auto max-w-7xl px-5 sm:px-8">
//           <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
//             <div>
//               <Link to="/" className="inline-flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
//                   <Zap size={22} fill="white" />
//                 </div>
//                 <span className="text-xl font-extrabold text-slate-900">
//                   Lead<span className="text-blue-600">Spark</span>
//                 </span>
//               </Link>

//               <p className="mt-5 max-w-sm text-xs leading-7 text-slate-500">
//                 Intelligent lead discovery and AI-powered prospecting for web
//                 agencies, freelancers and digital professionals.
//               </p>
//             </div>

//             <div>
//               <h4 className="mb-5 text-xs font-bold uppercase tracking-[2px] text-slate-900">
//                 Explore
//               </h4>
//               <div className="space-y-3 text-xs text-slate-500">
//                 {navigation.map(([name, id]) => (
//                   <a
//                     key={id}
//                     href={`#${id}`}
//                     onClick={(e) => scrollToSection(e, id)}
//                     className="block transition-colors hover:text-blue-600"
//                   >
//                     {name}
//                   </a>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <h4 className="mb-5 text-xs font-bold uppercase tracking-[2px] text-slate-900">
//                 Account & Support
//               </h4>
//               <div className="space-y-3 text-xs text-slate-500">
//                 <Link
//                   to="/login"
//                   className="block transition-colors hover:text-blue-600"
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/register"
//                   className="block transition-colors hover:text-blue-600"
//                 >
//                   Create Account
//                 </Link>
//                 <a
//                   href="mailto:support@leadspark.com"
//                   className="block transition-colors hover:text-blue-600"
//                 >
//                   Contact Support
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-7 text-center text-[10px] text-slate-400 sm:flex-row">
//             <p>© 2026 LeadSpark. All rights reserved.</p>
//             <p>
//               Built for smarter business growth.{" "}
//               <span className="text-blue-600">✦</span>
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { useAuthStore } from "../../store/authStore";
// import {
//   Zap,
//   ArrowRight,
//   Sparkles,
//   CheckCircle2,
//   Globe2,
//   Compass,
//   TrendingUp,
//   Bot,
//   Mail,
//   Download,
//   Menu,
//   X,
//   Target,
//   Search,
//   WandSparkles,
//   Rocket,
//   ChevronDown,
//   Database,
//   ShieldCheck,
//   Building2,
//   Star,
//   BarChart3,
//   MousePointer2,
//   Send,
//   Layers,
//   Clock3,
//   Phone,
//   MapPin,
// } from "lucide-react";

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.65, ease: "easeOut" },
//   },
// };

// const stagger = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.12 } },
// };

// const features = [
//   {
//     icon: Globe2,
//     title: "Precise Website Detection",
//     description:
//       "Automatically separates businesses into Website Found, No Website Listed, Unverified and Unreachable statuses.",
//     color: "blue",
//   },
//   {
//     icon: Compass,
//     title: "Google Places Discovery",
//     description:
//       "Discover businesses worldwide by keyword, country and dynamically selected cities using Google Places data.",
//     color: "violet",
//   },
//   {
//     icon: TrendingUp,
//     title: "Lead Quality Scoring",
//     description:
//       "Identify valuable prospects with intelligent 0–100 scoring based on reviews, customer activity and contact details.",
//     color: "emerald",
//   },
//   {
//     icon: Bot,
//     title: "Gemini AI Sales Strategist",
//     description:
//       "Get AI assistance grounded in your real leads. Discover sales angles, pricing strategies and objection responses.",
//     color: "purple",
//   },
//   {
//     icon: Mail,
//     title: "Multi-Channel Outreach",
//     description:
//       "Generate personalized cold emails, WhatsApp messages, Instagram DMs and Facebook Messenger pitches.",
//     color: "pink",
//   },
//   {
//     icon: Download,
//     title: "Professional CSV Export",
//     description:
//       "Export selected or filtered leads with UTF-8 BOM encoding for Excel, Google Sheets and CRM applications.",
//     color: "orange",
//   },
// ];

// const workflow = [
//   {
//     number: "01",
//     icon: Target,
//     title: "Select Your Target Market",
//     description:
//       "Choose your country, city and business niche. Find restaurants, dentists, agencies and more.",
//   },
//   {
//     number: "02",
//     icon: Search,
//     title: "Discover Qualified Leads",
//     description:
//       "Search businesses and filter those without a listed website to find potential opportunities.",
//   },
//   {
//     number: "03",
//     icon: WandSparkles,
//     title: "Generate AI Pitches",
//     description:
//       "Create personalized website proposals, sales strategies and outreach messages.",
//   },
//   {
//     number: "04",
//     icon: Rocket,
//     title: "Convert Into Clients",
//     description:
//       "Organize prospects, follow up and manage your lead pipeline from discovery to conversion.",
//   },
// ];

// const plans = [
//   {
//     name: "Freelancer",
//     price: "29",
//     description: "Perfect for solo web designers.",
//     features: [
//       "250 Lead Searches / mo",
//       "Website Status Detection",
//       "CSV Data Export",
//       "Standard Support",
//     ],
//   },
//   {
//     name: "Professional",
//     price: "79",
//     description: "For growing design agencies.",
//     popular: true,
//     features: [
//       "1,500 Lead Searches / mo",
//       "AI Lead Analysis & Blueprints",
//       "Multi-Channel Outreach Generator",
//       "Priority Support Tickets",
//     ],
//   },
//   {
//     name: "Agency",
//     price: "149",
//     description: "For scale teams & high volume.",
//     features: [
//       "Unlimited Searches",
//       "Custom Tagging & Notes",
//       "Dedicated Account Manager",
//       "Custom API Access",
//     ],
//   },
// ];

// const faqs = [
//   {
//     question: "Where does LeadSpark source business data?",
//     answer:
//       "LeadSpark queries Google Places Platform and related location services to discover business listings. Data availability and coverage depend on the selected location and Google API results.",
//   },
//   {
//     question: "How does website detection work?",
//     answer:
//       "LeadSpark checks whether an official website URL is associated with a business profile. Businesses without a listed URL are classified as No Website Listed. This does not necessarily mean that the business has no website.",
//   },
//   {
//     question: "Can I export leads to Excel or my CRM?",
//     answer:
//       "Yes! Selected or filtered leads can be downloaded as CSV files with UTF-8 BOM encoding for compatibility with Excel, Google Sheets and supported CRM tools.",
//   },
//   {
//     question: "How does the Gemini AI assistant help?",
//     answer:
//       "The AI assistant can help analyze available leads, suggest sales approaches, create outreach messages, recommend website features and help answer client objections.",
//   },
//   {
//     question: "Who should use LeadSpark?",
//     answer:
//       "LeadSpark is designed for freelance web developers, web design agencies, digital marketing professionals and sales teams looking for potential business clients.",
//   },
// ];

// const colorStyles = {
//   blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
//   violet:
//     "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
//   emerald:
//     "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
//   purple:
//     "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
//   pink: "bg-pink-50 text-pink-600 group-hover:bg-pink-600 group-hover:text-white",
//   orange:
//     "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
// };

// const Reveal = ({ children, className = "", delay = 0 }) => (
//   <motion.div
//     variants={fadeUp}
//     initial="hidden"
//     whileInView="visible"
//     viewport={{ once: true, amount: 0.15 }}
//     transition={{ delay }}
//     className={className}
//   >
//     {children}
//   </motion.div>
// );

// export const LandingPage = () => {
//   const { user } = useAuthStore();
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(0);

//   const closeMenu = () => setMenuOpen(false);

//   const scrollToSection = (event, id) => {
//     event.preventDefault();
//     closeMenu();

//     const section = document.getElementById(id);
//     if (section) {
//       section.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     }
//   };

//   const navigation = [
//     ["Home", "home"],
//     ["Features", "features"],
//     ["How It Works", "workflow"],
//     ["Pricing", "pricing"],
//     ["FAQ", "faq"],
//   ];

//   return (
//     <div
//       id="home"
//       className="min-h-screen overflow-hidden bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-700"
//     >
//       {/* NAVBAR */}
//       <header className="sticky top-0 z-50 border-b border-blue-100/70 bg-white/80 shadow-[0_4px_30px_rgba(37,99,235,0.06)] backdrop-blur-2xl">
//         <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
//           {/* Logo */}
//           <Link
//             to="/"
//             onClick={closeMenu}
//             className="group relative flex shrink-0 items-center gap-3"
//           >
//             <div className="absolute -inset-2 rounded-2xl bg-blue-100/0 blur-xl transition-all duration-500 group-hover:bg-blue-100/80" />

//             <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/25 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110">
//               <Zap
//                 size={25}
//                 fill="white"
//                 strokeWidth={2.5}
//                 className="transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
//             </div>

//             <div className="relative">
//               <span className="block text-[22px] font-black leading-none tracking-tight text-slate-900">
//                 Lead
//                 <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
//                   Spark
//                 </span>
//               </span>
//               <span className="mt-1.5 block text-[9px] font-bold uppercase tracking-[3.2px] text-slate-400">
//                 Lead Intelligence
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden items-center gap-1 rounded-full border border-slate-100 bg-slate-50/80 p-1.5 md:flex">
//             {navigation.map(([name, id]) => (
//               <a
//                 key={id}
//                 href={`#${id}`}
//                 onClick={(e) => scrollToSection(e, id)}
//                 className="group relative rounded-full px-4 py-2.5 text-[12px] font-bold text-slate-600 transition-all duration-300 hover:bg-white hover:text-blue-600 hover:shadow-sm"
//               >
//                 {name}
//                 <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300 group-hover:w-5" />
//               </a>
//             ))}
//           </nav>

//           {/* Desktop Actions */}
//           <div className="hidden items-center gap-3 md:flex">
//             {user ? (
//               <Link
//                 to="/dashboard"
//                 className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3.5 text-[12px] font-extrabold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0"
//               >
//                 <span className="absolute inset-0 translate-y-full bg-white/15 transition-transform duration-300 group-hover:translate-y-0" />
//                 <span className="relative">Go to Dashboard</span>
//                 <ArrowRight
//                   size={15}
//                   className="relative transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </Link>
//             ) : (
//               <>
//                 <Link
//                   to="/login"
//                   className="rounded-xl px-4 py-3 text-[12px] font-bold text-slate-600 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600"
//                 >
//                   Sign In
//                 </Link>

//                 <Link
//                   to="/register"
//                   className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3.5 text-[12px] font-extrabold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0"
//                 >
//                   <span className="absolute inset-0 translate-y-full bg-white/15 transition-transform duration-300 group-hover:translate-y-0" />
//                   <span className="relative">Get Started</span>
//                   <ArrowRight
//                     size={15}
//                     className="relative transition-transform duration-300 group-hover:translate-x-1"
//                   />
//                 </Link>
//               </>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-white text-slate-700 shadow-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 active:scale-95 md:hidden"
//             aria-label="Toggle navigation"
//             aria-expanded={menuOpen}
//           >
//             <AnimatePresence mode="wait" initial={false}>
//               <motion.span
//                 key={menuOpen ? "close" : "menu"}
//                 initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
//                 animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                 exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
//                 transition={{ duration: 0.18 }}
//               >
//                 {menuOpen ? <X size={22} /> : <Menu size={22} />}
//               </motion.span>
//             </AnimatePresence>
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         <AnimatePresence>
//           {menuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               className="overflow-hidden border-t border-blue-100/70 bg-white/95 shadow-xl shadow-blue-900/5 backdrop-blur-xl md:hidden"
//             >
//               <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8">
//                 {navigation.map(([name, id], index) => (
//                   <motion.a
//                     key={id}
//                     href={`#${id}`}
//                     onClick={(e) => scrollToSection(e, id)}
//                     initial={{ opacity: 0, x: -15 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.06 }}
//                     className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold text-slate-600 transition-all duration-200 hover:bg-blue-50 hover:pl-6 hover:text-blue-600"
//                   >
//                     {name}
//                     <ArrowRight
//                       size={15}
//                       className="opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
//                     />
//                   </motion.a>
//                 ))}

//                 <div className="my-2 border-t border-slate-100" />

//                 {user ? (
//                   <Link
//                     to="/dashboard"
//                     onClick={closeMenu}
//                     className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98]"
//                   >
//                     Go to Dashboard
//                     <ArrowRight size={16} />
//                   </Link>
//                 ) : (
//                   <>
//                     <Link
//                       to="/login"
//                       onClick={closeMenu}
//                       className="rounded-xl px-4 py-3.5 text-sm font-bold text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
//                     >
//                       Sign In
//                     </Link>

//                     <Link
//                       to="/register"
//                       onClick={closeMenu}
//                       className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98]"
//                     >
//                       Get Started
//                       <ArrowRight size={16} />
//                     </Link>
//                   </>
//                 )}

//                 <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
//                   Find leads. Grow your business.
//                 </p>
//               </nav>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </header>

//       {/* HERO */}
//       <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#F0F6FF] via-white to-white pb-24 pt-20 sm:pb-28 sm:pt-28">
//         <div className="pointer-events-none absolute inset-0 -z-10">
//           <div className="absolute left-1/2 top-[-250px] h-[650px] w-[850px] -translate-x-1/2 rounded-full bg-blue-200/40 blur-[120px]" />

//           <motion.div
//             animate={{ x: [0, 50, -30, 0], y: [0, 30, -20, 0] }}
//             transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -left-40 top-60 h-80 w-80 rounded-full bg-violet-200/50 blur-[100px]"
//           />

//           <motion.div
//             animate={{ x: [0, -40, 30, 0], y: [0, -25, 25, 0] }}
//             transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute -right-40 top-48 h-96 w-96 rounded-full bg-cyan-200/40 blur-[110px]"
//           />

//           <div
//             className="absolute inset-0 opacity-[0.35]"
//             style={{
//               backgroundImage:
//                 "linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)",
//               backgroundSize: "55px 55px",
//               maskImage: "linear-gradient(to bottom, black, transparent 80%)",
//             }}
//           />
//         </div>

//         <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//           >
//             <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-blue-700 shadow-sm sm:text-xs">
//               <Sparkles size={15} className="text-violet-500" />
//               Intelligent Lead Generation Platform
//               <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[9px] text-blue-700">
//                 AI POWERED
//               </span>
//             </div>
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 35 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.1 }}
//             className="mx-auto mt-9 max-w-5xl text-4xl font-black leading-[1.13] tracking-tight text-slate-900 sm:text-6xl lg:text-[76px]"
//           >
//             Find Businesses That
//             <br className="hidden sm:block" />
//             <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
//               Need Your Website.
//             </span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.25 }}
//             className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-500 sm:text-base"
//           >
//             Stop searching blindly for clients. Discover businesses, identify
//             website opportunities, qualify potential leads and generate
//             personalized AI-powered outreach — all in one platform.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="mt-9 flex flex-col justify-center gap-4 sm:flex-row"
//           >
//             {user ? (
//               <Link
//                 to="/dashboard"
//                 className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition-all hover:-translate-y-1 hover:shadow-blue-500/40"
//               >
//                 Go to Dashboard
//                 <ArrowRight
//                   size={18}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>
//             ) : (
//               <>
//                 <Link
//                   to="/register"
//                   className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition-all hover:-translate-y-1 hover:shadow-blue-500/40"
//                 >
//                   Start Free Discovery
//                   <ArrowRight
//                     size={18}
//                     className="transition-transform group-hover:translate-x-1"
//                   />
//                 </Link>

//                 <Link
//                   to="/login"
//                   className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-700 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600 hover:shadow-lg"
//                 >
//                   <MousePointer2 size={17} className="text-blue-600" />
//                   Explore Dashboard
//                 </Link>
//               </>
//             )}
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//             className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[11px] font-semibold text-slate-500"
//           >
//             {[
//               "Google Places Discovery",
//               "Smart Website Detection",
//               "AI-Powered Outreach",
//             ].map((item) => (
//               <span key={item} className="flex items-center gap-2">
//                 <CheckCircle2 size={15} className="text-emerald-500" />
//                 {item}
//               </span>
//             ))}
//           </motion.div>

//           {/* Decorative hero artwork */}
//           <div className="relative mx-auto mt-20 flex h-48 max-w-3xl items-center justify-center sm:mt-24 sm:h-56">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
//               className="absolute h-48 w-48 rounded-full border border-dashed border-blue-300/70 sm:h-56 sm:w-56"
//             />

//             <motion.div
//               animate={{ rotate: -360 }}
//               transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
//               className="absolute h-36 w-36 rounded-full border border-violet-200 sm:h-44 sm:w-44"
//             />

//             <motion.div
//               animate={{ scale: [1, 1.07, 1], rotate: [0, 5, 0] }}
//               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//               className="relative z-10 flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 text-white shadow-2xl shadow-blue-500/30 sm:h-28 sm:w-28"
//             >
//               <Zap size={48} fill="white" />
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
//               transition={{ duration: 4, repeat: Infinity }}
//               className="absolute left-[8%] top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-xl shadow-blue-100 sm:left-[17%]"
//             >
//               <Globe2 size={25} />
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
//               transition={{ duration: 4.5, repeat: Infinity }}
//               className="absolute right-[8%] top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-100 bg-white text-violet-600 shadow-xl shadow-violet-100 sm:right-[17%]"
//             >
//               <Bot size={25} />
//             </motion.div>

//             <motion.div
//               animate={{ x: [0, 8, 0] }}
//               transition={{ duration: 4, repeat: Infinity }}
//               className="absolute bottom-0 left-[20%] flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-500 shadow-lg"
//             >
//               <TrendingUp size={22} />
//             </motion.div>

//             <motion.div
//               animate={{ x: [0, -8, 0] }}
//               transition={{ duration: 4.5, repeat: Infinity }}
//               className="absolute bottom-0 right-[20%] flex h-12 w-12 items-center justify-center rounded-xl border border-amber-100 bg-white text-amber-500 shadow-lg"
//             >
//               <Target size={22} />
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, -7, 0] }}
//               transition={{ duration: 3.5, repeat: Infinity }}
//               className="absolute left-[1%] top-1/2 hidden rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-lg sm:block"
//             >
//               <span className="mr-2 text-blue-500">✦</span> Smart Discovery
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, 7, 0] }}
//               transition={{ duration: 3.8, repeat: Infinity }}
//               className="absolute right-[1%] top-1/2 hidden rounded-xl border border-violet-100 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-lg sm:block"
//             >
//               <span className="mr-2 text-violet-500">✦</span> AI Intelligence
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* TRUST STRIP */}
//       <section className="border-y border-slate-100 bg-slate-50/80 py-8">
//         <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-5 text-center sm:justify-between sm:px-8">
//           {[
//             [Database, "Real Business Data"],
//             [Bot, "AI-Powered Intelligence"],
//             [ShieldCheck, "Smart Qualification"],
//             [Download, "Easy Data Export"],
//           ].map(([Icon, label]) => (
//             <div
//               key={label}
//               className="flex items-center gap-2 text-xs font-bold text-slate-500"
//             >
//               <Icon size={18} className="text-blue-600" />
//               {label}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section
//         id="features"
//         className="relative scroll-mt-24 bg-white py-24 sm:py-28"
//       >
//         <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-[110px]" />

//         <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
//               Powerful Features
//             </span>
//             <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
//               Everything You Need to
//               <span className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
//                 Find Better Clients.
//               </span>
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
//               A complete lead generation toolkit designed to help freelancers
//               and agencies discover opportunities and grow faster.
//             </p>
//           </Reveal>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.1 }}
//             className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
//           >
//             {features.map((feature) => {
//               const Icon = feature.icon;
//               return (
//                 <motion.div
//                   key={feature.title}
//                   variants={fadeUp}
//                   whileHover={{ y: -9 }}
//                   className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60"
//                 >
//                   <div
//                     className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${colorStyles[feature.color]}`}
//                   >
//                     <Icon size={25} />
//                   </div>
//                   <h3 className="relative mt-6 text-lg font-bold text-slate-900">
//                     {feature.title}
//                   </h3>
//                   <p className="relative mt-3 text-xs leading-7 text-slate-500 sm:text-sm">
//                     {feature.description}
//                   </p>
//                   <div className="relative mt-6 flex items-center gap-2 text-xs font-bold text-blue-600 transition-all group-hover:gap-3">
//                     Explore capability <ArrowRight size={14} />
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         </div>
//       </section>

//       {/* HIGHLIGHT BANNER */}
//       <section className="px-5 py-12 sm:px-8">
//         <Reveal>
//           <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-8 shadow-xl shadow-blue-200 sm:p-14">
//             <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border-[45px] border-white/[0.10]" />
//             <div className="absolute -bottom-40 right-1/3 h-80 w-80 rounded-full bg-cyan-300/20 blur-[80px]" />

//             <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
//               <div className="max-w-2xl">
//                 <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
//                   <Zap size={13} /> Work smarter, not harder
//                 </div>
//                 <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">
//                   Your Next Client Is Out There. Find Them.
//                 </h2>
//                 <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100">
//                   Turn business discovery into a repeatable client acquisition
//                   workflow with intelligent tools built for modern web
//                   professionals.
//                 </p>
//               </div>

//               <Link
//                 to={user ? "/dashboard" : "/register"}
//                 className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-blue-600 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-50"
//               >
//                 {user ? "Go to Dashboard" : "Start Free Discovery"}
//                 <ArrowRight
//                   size={17}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* WORKFLOW */}
//       <section
//         id="workflow"
//         className="relative scroll-mt-24 bg-white py-24 sm:py-28"
//       >
//         <div className="mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
//               How It Works
//             </span>
//             <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
//               From Search to Signed Client
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
//               A simple four-step workflow designed to turn local business data
//               into real revenue.
//             </p>
//           </Reveal>

//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {workflow.map((step) => {
//               const Icon = step.icon;
//               return (
//                 <div
//                   key={step.number}
//                   className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg"
//                 >
//                   <div className="flex items-center justify-between">
//                     <span className="text-xs font-black tracking-widest text-blue-600">
//                       STEP {step.number}
//                     </span>
//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                       <Icon size={20} />
//                     </div>
//                   </div>
//                   <h3 className="mt-5 text-base font-bold text-slate-900">
//                     {step.title}
//                   </h3>
//                   <p className="mt-2.5 text-xs leading-6 text-slate-500">
//                     {step.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* PRICING */}
//       <section
//         id="pricing"
//         className="relative scroll-mt-24 bg-slate-50/70 py-24 sm:py-28"
//       >
//         <div className="mx-auto max-w-7xl px-5 sm:px-8">
//           <Reveal className="mx-auto mb-16 max-w-3xl text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
//               Pricing Plans
//             </span>
//             <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
//               Simple Plans That Scale With You
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
//               Start finding clients today and upgrade as your outreach grows.
//             </p>
//           </Reveal>

//           <div className="grid gap-8 lg:grid-cols-3">
//             {plans.map((plan) => (
//               <div
//                 key={plan.name}
//                 className={`flex flex-col justify-between rounded-2xl border p-8 transition-all ${
//                   plan.popular
//                     ? "border-blue-500 bg-white shadow-xl shadow-blue-500/10"
//                     : "border-slate-200 bg-white shadow-sm"
//                 }`}
//               >
//                 <div>
//                   <div className="flex items-center justify-between">
//                     <h3 className="text-lg font-bold text-slate-900">
//                       {plan.name}
//                     </h3>
//                     {plan.popular && (
//                       <span className="rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
//                         Popular
//                       </span>
//                     )}
//                   </div>
//                   <p className="mt-2 text-xs text-slate-500">
//                     {plan.description}
//                   </p>
//                   <div className="mt-6 flex items-baseline gap-1">
//                     <span className="text-4xl font-black text-slate-900">
//                       ${plan.price}
//                     </span>
//                     <span className="text-xs font-semibold text-slate-400">
//                       / month
//                     </span>
//                   </div>

//                   <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6 text-xs text-slate-600">
//                     {plan.features.map((feat) => (
//                       <li key={feat} className="flex items-center gap-2.5">
//                         <CheckCircle2
//                           size={15}
//                           className="shrink-0 text-emerald-500"
//                         />
//                         <span>{feat}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 <Link
//                   to={user ? "/dashboard" : "/register"}
//                   className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-extrabold transition-all ${
//                     plan.popular
//                       ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-xl"
//                       : "border border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
//                   }`}
//                 >
//                   {user ? "Go to Dashboard" : "Get Started"}
//                   <ArrowRight size={15} />
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ */}
//       <section id="faq" className="scroll-mt-24 bg-white py-24 sm:py-28">
//         <div className="mx-auto max-w-4xl px-5 sm:px-8">
//           <Reveal className="mb-14 text-center">
//             <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
//               FAQ
//             </span>
//             <h2 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
//               Frequently Asked Questions
//             </h2>
//           </Reveal>

//           <div className="space-y-3">
//             {faqs.map((item, index) => {
//               const isOpen = activeFaq === index;
//               return (
//                 <div
//                   key={item.question}
//                   className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
//                 >
//                   <button
//                     onClick={() => setActiveFaq(isOpen ? -1 : index)}
//                     className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-slate-900 hover:bg-slate-50"
//                   >
//                     <span>{item.question}</span>
//                     <ChevronDown
//                       size={18}
//                       className={`shrink-0 text-slate-400 transition-transform ${
//                         isOpen ? "rotate-180 text-blue-600" : ""
//                       }`}
//                     />
//                   </button>
//                   {isOpen && (
//                     <div className="border-t border-slate-100 px-6 py-4 text-xs leading-7 text-slate-500 sm:text-sm">
//                       {item.answer}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="border-t border-slate-200 bg-slate-50/70 py-10">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-xs text-slate-500 sm:flex-row sm:px-8">
//           <div className="flex items-center gap-2 font-bold text-slate-700">
//             <Zap size={16} className="text-blue-600" />
//             <span>LeadSpark</span>
//           </div>
//           <p>© {new Date().getFullYear()} LeadSpark. All rights reserved.</p>
//           <div className="flex items-center gap-5">
//             {navigation.map(([name, id]) => (
//               <a
//                 key={id}
//                 href={`#${id}`}
//                 onClick={(e) => scrollToSection(e, id)}
//                 className="hover:text-blue-600"
//               >
//                 {name}
//               </a>
//             ))}
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;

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