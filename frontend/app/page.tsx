'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Cloud,
  Menu,
  X,
  Layers,
  MousePointer2
} from 'lucide-react';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-gray-700 antialiased overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 via-white to-gray-50/40" />
      </div>

      {/* ========== NAVIGATION ========== */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <nav className={`flex items-center justify-between h-16 px-8 rounded-2xl transition-all duration-300 ${scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-gray-200/40 border border-gray-100'
            : ''
            }`}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-lg shadow-pink-500/30">
                <CheckCircle2 className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-gray-900">TodoFlow</span>
            </Link>

            {/* Center Nav Links */}
            <div className="hidden md:flex items-center gap-12">
              <Link href="#features" className="text-sm font-medium text-gray-500 hover:text-pink-500 transition-colors">
                Features
              </Link>
              <Link href="#how-it-works" className="text-sm font-medium text-gray-500 hover:text-pink-500 transition-colors">
                How it works
              </Link>
              <Link href="#pricing" className="text-sm font-medium text-gray-500 hover:text-pink-500 transition-colors">
                Pricing
              </Link>
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-4 flex-shrink-0">
              <Link
                href="/login"
                className="text-sm font-semibold text-gray-600 hover:text-gray-900 px-5 py-2.5 rounded-xl hover:bg-gray-100 transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="flex items-center gap-2 text-sm font-semibold text-white bg-pink-500 hover:bg-pink-600 px-6 py-2.5 rounded-xl shadow-lg shadow-pink-500/30 hover:shadow-pink-500/40 transition-all"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-3 text-gray-500 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-all"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-4 left-4 right-4 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-pink-500 flex items-center justify-center">
                  <CheckCircle2 className="text-white w-4 h-4" />
                </div>
                <span className="text-lg font-bold text-gray-900">TodoFlow</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all"
              >
                <X size={22} />
              </button>
            </div>

            {/* Links */}
            <div className="p-4">
              <Link href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-gray-700 hover:text-pink-500 hover:bg-pink-50 px-4 py-4 rounded-xl transition-all">
                Features
              </Link>
              <Link href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-gray-700 hover:text-pink-500 hover:bg-pink-50 px-4 py-4 rounded-xl transition-all">
                How it works
              </Link>
              <Link href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-gray-700 hover:text-pink-500 hover:bg-pink-50 px-4 py-4 rounded-xl transition-all">
                Pricing
              </Link>
            </div>

            {/* Actions */}
            <div className="p-4 pt-0 space-y-3">
              <Link href="/login" className="block w-full py-4 text-center text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all">
                Sign In
              </Link>
              <Link href="/signup" className="block w-full py-4 text-center text-sm font-semibold text-white bg-pink-500 hover:bg-pink-600 rounded-xl shadow-lg shadow-pink-500/30 transition-all">
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ========== HERO SECTION ========== */}
      <section className="pt-48 pb-32 px-6 md:pt-64 md:pb-48 min-h-[90vh] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          {/* Content */}
          <div className="max-w-3xl mx-auto text-center mb-20">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-pink-50 border border-pink-100">
              <Sparkles size={14} className="text-pink-500" />
              <span className="text-xs font-semibold text-pink-600 uppercase tracking-wide">AI-Powered Productivity</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-8">
              Organize your work,
              <br />
              <span className="bg-gradient-to-r from-pink-500 via-pink-400 to-pink-600 bg-clip-text text-transparent">
                effortlessly.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-12">
              A calm workspace designed to help you focus on what truly matters. Let AI handle the rest.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-pink-500 to-pink-600 rounded-2xl shadow-xl shadow-pink-500/30 hover:shadow-pink-500/40 hover:-translate-y-1 transition-all"
              >
                Start Free Today
                <ArrowRight size={18} />
              </Link>
              <Link
                href="#features"
                className="w-full sm:w-auto flex items-center justify-center px-8 py-4 text-base font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-2xl hover:border-gray-300 hover:bg-gray-50 transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-12 mb-20">
            <div className="flex items-center gap-3">
              <Shield size={20} className="text-pink-400" />
              <span className="text-sm font-medium text-gray-500">Secure</span>
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex items-center gap-3">
              <Zap size={20} className="text-pink-400" />
              <span className="text-sm font-medium text-gray-500">Fast</span>
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex items-center gap-3">
              <Cloud size={20} className="text-pink-400" />
              <span className="text-sm font-medium text-gray-500">Synced</span>
            </div>
          </div>

          {/* App Preview */}
          <div className="relative max-w-4xl mx-auto">
            {/* Glow */}
            <div className="absolute -inset-8 bg-gradient-to-r from-pink-100/60 via-pink-50/40 to-gray-100/60 rounded-[3rem] blur-3xl" />

            {/* Window */}
            <div className="relative bg-white p-3 md:p-5 rounded-2xl md:rounded-3xl shadow-2xl shadow-gray-300/50 border border-gray-100">
              <div className="bg-gray-50 rounded-xl md:rounded-2xl border border-gray-200 overflow-hidden">
                {/* Title Bar */}
                <div className="h-12 border-b border-gray-200 px-6 flex items-center bg-white">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-pink-400" />
                    <div className="w-3 h-3 rounded-full bg-gray-300" />
                    <div className="w-3 h-3 rounded-full bg-gray-200" />
                  </div>
                  <div className="flex-1 text-center text-xs text-gray-400 font-medium">TodoFlow Dashboard</div>
                  <div className="w-16" />
                </div>

                {/* Content */}
                <div className="p-6 md:p-10 space-y-5 bg-gray-50">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-5 bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                      <div className="w-6 h-6 rounded-full border-2 border-pink-400 flex-shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 bg-gray-100 rounded-full w-2/3" />
                        <div className="h-2.5 bg-gray-50 rounded-full w-2/5" />
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-100" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES SECTION ========== */}
      <section id="features" className="py-40 md:py-52 px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <span className="inline-block text-xs font-semibold text-pink-500 uppercase tracking-wider mb-4">Core Features</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Built for focus</h2>
            <p className="text-lg text-gray-500 max-w-lg mx-auto">
              Simple tools that adapt to your workflow, not the other way around.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="text-pink-500" size={26} />}
              title="AI Assistant"
              desc="Use natural language to create, update, and organize your tasks effortlessly."
            />
            <FeatureCard
              icon={<Layers className="text-pink-400" size={26} />}
              title="Clean Design"
              desc="A distraction-free interface that helps you stay focused on what matters."
            />
            <FeatureCard
              icon={<MousePointer2 className="text-pink-500" size={26} />}
              title="Quick Actions"
              desc="Keyboard shortcuts and smart gestures for lightning-fast task management."
            />
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="pt-32 pb-24 px-6 bg-gray-50 border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
            {/* Brand */}
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
                  <CheckCircle2 className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-gray-900">TodoFlow</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                A calm and minimal workspace for modern productivity.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-5">Product</h4>
              <ul className="space-y-4">
                <li><Link href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">Features</Link></li>
                <li><Link href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">Pricing</Link></li>
                <li><Link href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">Updates</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-5">Company</h4>
              <ul className="space-y-4">
                <li><Link href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">About</Link></li>
                <li><Link href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">Blog</Link></li>
                <li><Link href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-5">Legal</h4>
              <ul className="space-y-4">
                <li><Link href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">Privacy</Link></li>
                <li><Link href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-gray-400">© 2026 TodoFlow. All rights reserved.</p>
            <div className="flex items-center gap-8">
              <Link href="#" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">Twitter</Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">GitHub</Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-pink-500 transition-colors">Discord</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="group p-10 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:border-pink-100 hover:shadow-2xl hover:shadow-pink-100/40 transition-all duration-500">
      <div className="w-16 h-16 rounded-2xl bg-pink-50 border border-pink-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-500 leading-relaxed">{desc}</p>
    </div>
  );
}
