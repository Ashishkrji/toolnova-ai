"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Upload, 
  ArrowLeft, 
  CheckCircle2, 
  Info, 
  ArrowRight,
  ChevronDown,
  Zap,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";

interface ToolPageProps {
  params: { tool: string };
}

export default function ToolPage({ params }: ToolPageProps) {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const toolName = params.tool.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };

  const processFiles = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
    }, 2000);
  };

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 space-y-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to all tools
      </Link>

      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold">{toolName}</h1>
        <p className="text-slate-400 text-lg">Fast, secure, and accurate {toolName.toLowerCase()} tool for professional use.</p>
      </div>

      {/* Main Tool UI */}
      <section className="glass-card !p-8 md:!p-12 border border-white/5 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {!isProcessing && !isComplete ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`border-2 border-dashed rounded-3xl p-12 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-6 ${
                dragActive ? "border-indigo-500 bg-indigo-500/5" : "border-white/10 hover:border-white/20"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                <Upload className="w-10 h-10 text-slate-400" />
              </div>
              <div>
                <p className="text-xl font-bold">Select files to upload</p>
                <p className="text-slate-400 mt-2 text-sm">or drag and drop them here</p>
              </div>
              <button 
                className="btn-primary"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                Choose Files
              </button>
              <input 
                id="file-upload" 
                type="file" 
                multiple 
                className="hidden" 
                onChange={(e) => e.target.files && setFiles(Array.from(e.target.files))}
              />

              {files.length > 0 && (
                <div className="mt-8 pt-8 border-t border-white/5 w-full">
                  <p className="text-sm font-semibold text-slate-300 mb-4">{files.length} files selected</p>
                  <button className="btn-primary w-full" onClick={processFiles}>
                    Run Tool
                  </button>
                </div>
              )}
            </motion.div>
          ) : isProcessing ? (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 space-y-8"
            >
              <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
              <p className="text-xl font-bold">Processing your files...</p>
              <p className="text-slate-400 text-sm">Everything happens locally in your browser.</p>
            </motion.div>
          ) : (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-20 space-y-6"
            >
              <CheckCircle2 className="w-20 h-20 text-emerald-500" />
              <div className="text-center">
                <h2 className="text-2xl font-bold">Success!</h2>
                <p className="text-slate-400 mt-2">Your files have been processed successfully.</p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <button className="btn-primary">Download Result</button>
                <button className="btn-outline" onClick={() => setIsComplete(false)}>Start Over</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SEO Content Section */}
      <section className="space-y-8 pt-12">
        <div className="prose prose-invert max-w-none">
          <h2 className="text-2xl font-bold tracking-tight">How to use our {toolName}?</h2>
          <p className="text-slate-400 leading-relaxed">
            Our {toolName} is designed to be the fastest and most secure tool available online. 
            Using advanced client-side processing, your documents never leave your local environment, 
            ensuring 100% privacy and lightning-fast speeds. Simply upload your files, wait for 
            the magic to happen, and download your optimized results instantly.
          </p>

          <h3 className="text-xl font-bold mt-8">Benefits of ToolNova AI</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <Zap className="w-5 h-5 text-indigo-400" />
              <span className="text-sm font-medium">Blazing fast local processing</span>
            </div>
            <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-medium">Enterprise-grade document privacy</span>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="space-y-4 pt-12">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {[
              { q: `Is ${toolName} free?`, a: "Yes, all tools on ToolNova AI are 100% free to use." },
              { q: "Are my files safe?", a: "Absolutely. We process all files locally in your browser. We never upload your data to our servers." }
            ].map((faq, i) => (
              <div key={i} className="glass-card !p-5 border-white/5">
                <div className="flex justify-between items-center cursor-pointer">
                  <span className="font-semibold text-sm">{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                </div>
                <p className="text-sm text-slate-400 mt-3">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
