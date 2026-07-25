import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { QodeasyLogo } from '../common/QodeasyLogo';
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  FileText,
  CheckCircle2,
  XCircle,
  Share2,
  Play,
  Linkedin,
  Twitter,
  Sliders,
  Database,
  Lock,
  Layers,
  Check
} from 'lucide-react';

export const LandingView: React.FC = () => {
  const { setCurrentRoute } = useApp();

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] text-slate-900 flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden select-none">
      {/* Dashed outer border line matching inspiration image layout */}
      <div className="absolute inset-4 sm:inset-8 border border-dashed border-slate-200/80 rounded-3xl pointer-events-none z-0" />

      {/* Floating Card 1: Top-Left Knowledge Source & Evidence Citation */}
      <motion.div
        initial={{ opacity: 0, x: -60, y: -40, rotate: -10 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: -6 }}
        whileHover={{ scale: 1.05, rotate: -2, zIndex: 30 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        className="absolute top-10 left-6 sm:top-14 sm:left-16 w-72 sm:w-84 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xl z-10 cursor-pointer hidden md:block"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 leading-tight">Q3 Security Whitepaper.pdf</p>
              <p className="text-[10px] text-slate-500 font-medium">Knowledge Graph Source #104</p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Verified</span>
          </span>
        </div>

        <p className="text-[11px] text-slate-600 mt-3 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-sans">
          <span className="bg-amber-100 text-amber-900 px-1 rounded font-semibold">"Zero-Trust Auth eliminates lateral data exposure"</span> — Verified claim linked to 12 generated campaign slides.
        </p>

        <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100 text-[10px] text-slate-400">
          <div className="flex items-center gap-2">
            <Database className="w-3.5 h-3.5 text-indigo-500" />
            <span className="font-semibold text-slate-600">8 Claims Grounded</span>
          </div>
          <span>Updated Today</span>
        </div>
      </motion.div>

      {/* Floating Card 2: Top-Right Machine-Enforced Brand Kit (Yellow Sticky Style) */}
      <motion.div
        initial={{ opacity: 0, x: 60, y: -40, rotate: 10 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 5 }}
        whileHover={{ scale: 1.05, rotate: 1, zIndex: 30 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100, delay: 0.1 }}
        className="absolute top-12 right-6 sm:top-16 sm:right-16 w-72 sm:w-80 bg-[#FEF9C3] p-4 rounded-2xl border border-yellow-300/80 shadow-xl z-10 cursor-pointer text-slate-900 hidden md:block"
      >
        <div className="flex items-center justify-between border-b border-yellow-300/60 pb-2 mb-2.5">
          <div className="flex items-center gap-1.5 font-bold text-xs text-amber-900">
            <Sliders className="w-3.5 h-3.5 text-amber-800" />
            <span>Brand Kit Rules: Qodeasy AI</span>
          </div>
          <span className="text-[9px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-mono font-bold">STRICT</span>
        </div>

        <div className="space-y-2 text-xs font-medium">
          <div className="flex items-center justify-between bg-white/70 p-2 rounded-lg border border-yellow-200/80">
            <span className="text-[11px] text-slate-800 font-semibold">Primary Color: #4F46E5</span>
            <span className="w-3.5 h-3.5 rounded-full bg-indigo-600 border border-white shadow-2xs" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider">Blocked Terminology</span>
            <div className="flex flex-wrap gap-1">
              <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded text-[10px] font-bold border border-rose-200 flex items-center gap-1">
                <XCircle className="w-3 h-3 text-rose-600" />
                <span>"100% Failproof"</span>
              </span>
              <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded text-[10px] font-bold border border-rose-200 flex items-center gap-1">
                <XCircle className="w-3 h-3 text-rose-600" />
                <span>"Zero Latency"</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 pt-2 border-t border-yellow-300/60 text-[10px] text-yellow-900/80 font-semibold">
          <span>Machine Guardrails Active</span>
          <span className="text-emerald-700 font-bold">100% Compliant</span>
        </div>
      </motion.div>

      {/* Floating Card 3: Bottom-Left Dark Social Campaign Variant */}
      <motion.div
        initial={{ opacity: 0, x: -60, y: 40, rotate: -8 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: -4 }}
        whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100, delay: 0.2 }}
        className="absolute bottom-10 left-6 sm:bottom-14 sm:left-16 w-72 sm:w-80 bg-[#0F172A] p-4 rounded-2xl border border-slate-800 shadow-2xl z-10 cursor-pointer text-white hidden md:block"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-indigo-500/20 text-indigo-400 rounded-lg">
              <Linkedin className="w-4 h-4 fill-current" />
            </div>
            <div>
              <span className="text-xs font-bold text-white">LinkedIn Executive Post</span>
              <p className="text-[10px] text-slate-400">Tailored Variant • Campaign #01</p>
            </div>
          </div>
          <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold border border-indigo-500/30">
            Ready to Publish
          </span>
        </div>

        <p className="text-[11px] text-slate-300 mt-2.5 leading-relaxed font-sans bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
          🚀 Autonomous AI isn't just about speed — it's about verifiable truth. Here is how our engineering team eliminated hallucinated claims in enterprise campaigns...
        </p>

        <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-800 text-[10px] text-slate-400">
          <div className="flex items-center gap-2 text-indigo-300 font-semibold">
            <Share2 className="w-3.5 h-3.5" />
            <span>LinkedIn • X • Instagram</span>
          </div>
          <span className="text-emerald-400 font-bold">Cost: $0.04</span>
        </div>
      </motion.div>

      {/* Floating Card 4: Bottom-Right Visual Canvas & Slide Generator Preview */}
      <motion.div
        initial={{ opacity: 0, x: 60, y: 40, rotate: 8 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 5 }}
        whileHover={{ scale: 1.05, rotate: 1, zIndex: 30 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100, delay: 0.3 }}
        className="absolute bottom-10 right-6 sm:bottom-14 sm:right-16 w-72 sm:w-80 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-2xl z-10 cursor-pointer text-slate-900 hidden md:block overflow-hidden"
      >
        <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-950 p-4 text-white flex flex-col justify-between border border-slate-800 group">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold bg-white/20 px-2 py-0.5 rounded text-white backdrop-blur-xs">
              SLIDE 1 / 5
            </span>
            <Layers className="w-3.5 h-3.5 text-indigo-300" />
          </div>

          <div>
            <h4 className="text-sm font-extrabold leading-tight text-white drop-shadow">
              Autonomous AI Campaign Architecture
            </h4>
            <p className="text-[10px] text-indigo-200 mt-1 line-clamp-1">
              Verifiable facts, brand rules & instant multi-channel dispatch.
            </p>
          </div>

          <div className="flex items-center justify-between text-[9px] text-indigo-300 pt-1 border-t border-indigo-700/50">
            <span>Canvas Editor Active</span>
            <span className="flex items-center gap-1 font-bold text-emerald-400">
              <Check className="w-3 h-3" /> Auto-Saved
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2.5 px-1 text-[10px] text-slate-500 font-medium">
          <span className="font-bold text-slate-800">Qodeasy Canvas Studio</span>
          <span>Carousel & Reel Export</span>
        </div>
      </motion.div>

      {/* Main Center Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-20 flex flex-col items-center text-center max-w-2xl px-4 py-8"
      >
        {/* Brand Logo Badge */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6 drop-shadow-md"
        >
          <QodeasyLogo size={56} />
        </motion.div>

        {/* Studio Name */}
        <div className="flex items-center gap-2.5 mb-2">
          <h1 className="font-serif text-4xl sm:text-5xl text-slate-900 tracking-tight font-normal">
            Qodeasy AI Studio
          </h1>
          <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 uppercase tracking-wide">
            v2.4
          </span>
        </div>

        {/* Hero Tagline */}
        <p className="text-xl sm:text-2xl font-serif text-slate-800 tracking-tight mb-4">
          Never Lose a Campaign Concept Again !
        </p>

        {/* Qodeasy Product Pitch */}
        <p className="text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed mb-8">
          An autonomous multi-format social asset studio powered by source-backed evidence, machine-enforced brand rules, and enterprise RBAC workflows.
        </p>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setCurrentRoute('login')}
            className="bg-[#18181B] hover:bg-black text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-xl hover:shadow-2xl transition-all cursor-pointer flex items-center gap-2.5 group border border-slate-800"
          >
            <span>Launch Studio & Select RBAC Role</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Subtitle Capabilities Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-12 text-xs font-semibold text-slate-500">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Source-Backed Evidence Graph</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Machine Brand Kit Rules</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-amber-600" />
            <span>Role-Based Permissions</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
