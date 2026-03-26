"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Search, 
  Sparkle, 
  FileText, 
  Image as ImageIcon, 
  SearchCode, 
  Settings2, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Star 
} from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "AI Tools", icon: <Sparkle className="w-5 h-5" />, color: "text-indigo-400" },
    { name: "Image Tools", icon: <ImageIcon className="w-5 h-5" />, color: "text-cyan-400" },
    { name: "PDF Tools", icon: <FileText className="w-5 h-5" />, color: "text-rose-400" },
    { name: "SEO Tools", icon: <SearchCode className="w-5 h-5" />, color: "text-emerald-400" },
    { name: "Dev Tools", icon: <Settings2 className="w-5 h-5" />, color: "text-amber-400" },
  ];

  const popularTools = [
    { title: "AI Image Enhancer", desc: "Upscale and clear your images instantly.", icon: <Sparkle />, tag: "AI" },
    { title: "Background Remover", desc: "Remove image backgrounds in 1-click.", icon: <ImageIcon />, tag: "AI" },
    { title: "PDF Compressor", desc: "Reduce file size while keeping quality.", icon: <FileText />, tag: "Utility" },
    { title: "Keyword Generator", desc: "Get trending keywords for SEO.", icon: <SearchCode />, tag: "SEO" },
  ];

  return (
    <div className="flex flex-col gap-12 sm:gap-20 py-12 px-4">
      {/* Hero Section */}
      <section className="container mx-auto max-w-5xl text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" /> Best Free AI Tools
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            100+ Free AI Tools in <br /> 
            <span className="gradient-text">One Powerful Place</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
            Experience the future of productivity. Access professional-grade AI generators, 
            document utilities, and image enhancers without login or fees.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="max-w-xl mx-auto relative"
        >
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-slate-500" />
          </div>
          <input
            type="text"
            placeholder="Search for image tools, PDF utilities, etc..."
            className="w-full h-16 pl-12 pr-4 bg-slate-900/50 border border-white/10 rounded-2xl focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 backdrop-blur-xl transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute right-3 top-3">
            <button className="h-10 px-6 bg-white text-slate-950 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">
              Search
            </button>
          </div>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-6 py-4 glass-card rounded-2xl border border-white/5"
            >
              <span className={cat.color}>{cat.icon}</span>
              <span className="font-semibold text-sm">{cat.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Popular Tools Section */}
      <section className="container mx-auto py-12" id="tools">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold">Popular AI Tools</h2>
            <p className="text-slate-400 mt-2">The most used tools by our community</p>
          </div>
          <button className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors">View All →</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularTools.map((tool, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card flex flex-col items-start h-full group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 flex items-center justify-center mb-6 group-hover:from-indigo-500 group-hover:to-cyan-500 group-hover:text-white transition-all duration-500">
                {tool.icon}
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-500 mb-2">{tool.tag}</span>
              <h3 className="text-xl font-bold mb-3">{tool.title}</h3>
              <p className="text-sm text-slate-400 mb-8">{tool.desc}</p>
              <button className="mt-auto w-full py-3 rounded-xl border border-white/5 hover:bg-white text-white hover:text-slate-950 font-bold transition-all duration-300">
                Use Tool
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto py-20 border-y border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2">Secure & Private</h4>
              <p className="text-sm text-slate-400">Your files never leave your browser for privacy-first processing.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2">Fast & Free</h4>
              <p className="text-sm text-slate-400">Experience lightning-fast processing with zero price tags.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-400">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2">High Performance</h4>
              <p className="text-sm text-slate-400">Industry-leading speed for complex document conversions.</p>
            </div>
          </div>
        </div>
      </section>
      {/* How It Works Section */}
      <section className="container mx-auto py-12">
        <h2 className="text-3xl font-bold text-center mb-16">How ToolNova Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {[
            { step: "01", title: "Choose Tool", desc: "Select from 100+ AI and utility tools in our dashboard." },
            { step: "02", title: "Upload / Input", desc: "Drag and drop your files. We process them 100% locally." },
            { step: "03", title: "Get Result", desc: "Download your processed files instantly with zero wait." }
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4">
              <div className="text-6xl font-black text-white/5 absolute -top-10 select-none">{s.step}</div>
              <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center font-bold relative z-10">
                {s.step}
              </div>
              <h4 className="text-xl font-bold">{s.title}</h4>
              <p className="text-sm text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">Trusted by Thousands</h2>
          <p className="text-slate-400 mt-2">See what our community has to say about ToolNova AI</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Alex Rivera", role: "UI Designer", text: "The fastest PDF tool I've ever used. The interface is stunning." },
            { name: "Sarah Chen", role: "Content Creator", text: "ToolNova's AI image tools are a game changer for my workflow." },
            { name: "James Wilson", role: "Developer", text: "Clean, fast, and secure. Exactly what a utility tools site should be." }
          ].map((t, i) => (
            <div key={i} className="glass-card flex flex-col space-y-4">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-slate-300 italic">"{t.text}"</p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10" />
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="container mx-auto py-20 border-t border-white/5" id="blog">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold">Latest from Blog</h2>
            <p className="text-slate-400 mt-2">Tips and guides on using AI tools effectively</p>
          </div>
          <button className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors">Read All Articles →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "10 Best Free AI Tools for Productivity in 2025", category: "AI Guides", date: "Oct 24, 2025" },
            { title: "How to compress images without losing quality", category: "Tutorials", date: "Oct 22, 2025" }
          ].map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="h-48 w-full bg-slate-900 rounded-3xl mb-6 overflow-hidden border border-white/5">
                <div className="w-full h-full bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="space-y-3">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">{post.category}</span>
                <h3 className="text-2xl font-bold group-hover:text-indigo-400 transition-colors">{post.title}</h3>
                <p className="text-sm text-slate-500">{post.date} • 5 min read</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
