import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Wand2, ShieldCheck, Sparkles, ChevronRight, PenTool } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <PenTool className="w-8 h-8 text-indigo-600" />
          <span className="text-2xl font-bold tracking-tight text-slate-900">LetterCraft AI</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/generator" className="bg-indigo-600 text-white px-5 py-2.5 rounded-full font-medium shadow-md shadow-indigo-200 hover:bg-indigo-700 hover:shadow-lg transition-all">Start Writing</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-medium text-sm mb-8 border border-indigo-100">
          <Sparkles className="w-4 h-4" />
          <span>The smarter way to write letters</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8">
          Write the Right Letter <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">for Every Situation</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Create professional, well-structured letters in seconds with our smart templates and AI-powered writing assistance. From job applications to official complaints.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/generator" className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-full font-semibold shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 transition-all flex items-center justify-center gap-2 text-lg">
            Create a Letter Now
            <ChevronRight className="w-5 h-5" />
          </Link>
          <a href="#features" className="w-full sm:w-auto bg-white text-slate-700 px-8 py-4 rounded-full font-semibold border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all text-lg">
            See Features
          </a>
        </div>
      </main>

      {/* Features Grid */}
      <section id="features" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need to write perfectly</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Our platform provides all the tools to ensure your letters are professional, polite, and effective.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Wand2 className="w-6 h-6 text-purple-600" />}
              title="AI Writing Assistant"
              description="Stuck on what to say? Let our AI suggest the perfect phrasing, fix grammar, and adjust the tone of your letter."
              color="bg-purple-50"
            />
            <FeatureCard 
              icon={<FileText className="w-6 h-6 text-blue-600" />}
              title="100+ Smart Templates"
              description="Pre-formatted templates for students, employees, businesses, and personal use. Just fill in the blanks."
              color="bg-blue-50"
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6 text-emerald-600" />}
              title="Professional Formats"
              description="Automatically formats your letters according to strict professional standards, ready to download as PDF."
              color="bg-emerald-50"
            />
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">Letters for every scenario</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['Student Leaves', 'Job Applications', 'Government Complaints', 'Business Proposals', 'Personal Apologies', 'Resignation Letters', 'Thank You Notes'].map((tag) => (
              <span key={tag} className="px-6 py-3 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-medium hover:bg-slate-700 transition cursor-pointer">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }) {
  return (
    <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300 group">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${color} group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
