import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PenTool, Send, Copy, Download, Loader2, ArrowLeft, ChevronDown, ChevronUp, User, Building, MapPin, Calendar, Type, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import html2pdf from 'html2pdf.js';

export default function Generator() {
  const [situation, setSituation] = useState('');
  const [tone, setTone] = useState('Professional');
  const [language, setLanguage] = useState('English');
  
  const [senderName, setSenderName] = useState('');
  const [senderAddress, setSenderAddress] = useState('');
  const [senderCityStateZip, setSenderCityStateZip] = useState('');
  const [date, setDate] = useState('');
  
  const [recipientName, setRecipientName] = useState('');
  const [recipientTitle, setRecipientTitle] = useState('');
  const [recipientCompany, setRecipientCompany] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [recipientCityStateZip, setRecipientCityStateZip] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState('');
  
  const letterRef = useRef(null);

  const [showSenderDetails, setShowSenderDetails] = useState(false);
  const [showRecipientDetails, setShowRecipientDetails] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!situation.trim()) return;
    
    setIsLoading(true);
    try {
      const payload = {
        situation, tone, language, 
        senderName, senderAddress, senderCityStateZip, date,
        recipientName, recipientTitle, recipientCompany, recipientAddress, recipientCityStateZip
      };
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to generate letter');
      }

      const data = await response.json();
      setGeneratedLetter(data.letter);
    } catch (error) {
      console.error(error);
      alert('Error generating letter. Please make sure the backend is running and the API key is configured.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(generatedLetter);
        alert('Letter copied to clipboard!');
      } else {
        throw new Error("Clipboard API not supported");
      }
    } catch (err) {
      console.error('Copy failed:', err);
      alert('Copy failed. Please select the text and copy manually.');
    }
  };

  const handleDownload = async () => {
    try {
      if (!letterRef.current) {
        alert("Could not find the letter content to download.");
        return;
      }
      
      const element = letterRef.current;
      const opt = {
        margin:       1,
        filename:     'LetterCraft_Generated.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
      };

      // html2pdf is sometimes tricky with ESM imports, so we handle potential errors gracefully
      if (typeof html2pdf !== 'function') {
        throw new Error("PDF Library not loaded properly");
      }
      
      html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error('Download failed:', err);
      // Fallback to basic text download if PDF generation fails
      const el = document.createElement("a");
      const file = new Blob([generatedLetter], {type: 'text/plain'});
      el.href = URL.createObjectURL(file);
      el.download = "LetterCraft_Generated.txt";
      document.body.appendChild(el);
      el.click();
    }
  };

  return (
    <div className="min-h-screen bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-indigo-50 via-white to-purple-50 font-sans text-slate-900 selection:bg-indigo-200">
      
      {/* Header */}
      <header className="bg-white/60 backdrop-blur-xl border-b border-white/50 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-1 font-medium">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back</span>
            </Link>
            <div className="w-px h-6 bg-slate-300 mx-2"></div>
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-1.5 bg-indigo-600 rounded-lg group-hover:bg-indigo-700 transition">
                <PenTool className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                LetterCraft AI
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col xl:flex-row gap-8">
        
        {/* Left Column: Input Form */}
        <div className="w-full xl:w-[500px] flex-shrink-0 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/70 backdrop-blur-xl p-6 md:p-8 rounded-3xl shadow-xl border border-white"
          >
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              Compose Letter
            </h2>
            <form onSubmit={handleGenerate} className="space-y-6">
              
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-700">
                  Describe your situation
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="e.g., I need to request 3 days of leave from my manager..."
                  className="w-full bg-white/80 border border-slate-200 rounded-2xl p-4 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none resize-none transition-all duration-300 shadow-inner text-slate-800"
                  value={situation}
                  onChange={(e) => setSituation(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                    <Type className="w-4 h-4 text-indigo-500" /> Tone
                  </label>
                  <select 
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-3 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none bg-white transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    <option>Professional</option>
                    <option>Formal</option>
                    <option>Polite</option>
                    <option>Friendly</option>
                    <option>Strict</option>
                    <option>Apologetic</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                    <Globe className="w-4 h-4 text-purple-500" /> Language
                  </label>
                  <select 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-3 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none bg-white transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    <option>English</option>
                    <option>Tamil</option>
                    <option>Hindi</option>
                    <option>Telugu</option>
                    <option>Malayalam</option>
                    <option>Kannada</option>
                  </select>
                </div>
              </div>

              {/* Sender Details Accordion */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white/50 backdrop-blur-md transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
                <button 
                  type="button"
                  onClick={() => setShowSenderDetails(!showSenderDetails)}
                  className="w-full flex items-center justify-between p-4 bg-white/40 hover:bg-white/60 transition-colors"
                >
                  <span className="flex items-center gap-2 font-semibold text-slate-700 text-sm">
                    <span className="p-1.5 bg-indigo-100 text-indigo-600 rounded-lg"><User className="w-4 h-4"/></span>
                    Your Details (Optional)
                  </span>
                  {showSenderDetails ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>
                <AnimatePresence>
                  {showSenderDetails && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Name</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. John Doe" value={senderName} onChange={(e) => setSenderName(e.target.value)} />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Address</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. 123 Main St" value={senderAddress} onChange={(e) => setSenderAddress(e.target.value)} />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">City, State, ZIP</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. New York, NY" value={senderCityStateZip} onChange={(e) => setSenderCityStateZip(e.target.value)} />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1"><Calendar className="w-3 h-3"/> Date</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. July 16, 2026" value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Recipient Details Accordion */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white/50 backdrop-blur-md transition-all duration-300 hover:border-purple-200 hover:shadow-md">
                <button 
                  type="button"
                  onClick={() => setShowRecipientDetails(!showRecipientDetails)}
                  className="w-full flex items-center justify-between p-4 bg-white/40 hover:bg-white/60 transition-colors"
                >
                  <span className="flex items-center gap-2 font-semibold text-slate-700 text-sm">
                    <span className="p-1.5 bg-purple-100 text-purple-600 rounded-lg"><Building className="w-4 h-4"/></span>
                    Recipient Details (Optional)
                  </span>
                  {showRecipientDetails ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>
                <AnimatePresence>
                  {showRecipientDetails && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Name</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. Jane Smith" value={recipientName} onChange={(e) => setRecipientName(e.target.value)} />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Title</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. Hiring Manager" value={recipientTitle} onChange={(e) => setRecipientTitle(e.target.value)} />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1"><Building className="w-3 h-3"/> Company/Hospital</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. Acme Corp" value={recipientCompany} onChange={(e) => setRecipientCompany(e.target.value)} />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1"><MapPin className="w-3 h-3"/> Address</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. 456 Tech Ave" value={recipientAddress} onChange={(e) => setRecipientAddress(e.target.value)} />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">City, State, ZIP</label>
                          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-500/50 outline-none text-sm shadow-sm transition" placeholder="e.g. SF, CA 94105" value={recipientCityStateZip} onChange={(e) => setRecipientCityStateZip(e.target.value)} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                disabled={isLoading || !situation.trim()}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-[0_8px_30px_rgb(79,70,229,0.3)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.5)]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Crafting your letter...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Generate Professional Letter
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Right Column: Output */}
        <div className="w-full flex-1 flex flex-col h-full min-h-[700px]">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/40 backdrop-blur-3xl rounded-3xl border border-white/60 flex flex-col h-full overflow-hidden shadow-2xl relative"
          >
            
            {/* Toolbar */}
            <div className="h-16 border-b border-white/40 bg-white/40 flex items-center justify-between px-6 sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="font-semibold text-slate-700 ml-4 tracking-wide text-sm uppercase">Preview</span>
              </div>
              
              {generatedLetter && (
                <div className="flex gap-3">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 rounded-xl shadow-sm border border-slate-200 transition"
                  >
                    <Copy className="w-4 h-4 text-indigo-600" />
                    Copy
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-md transition"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </motion.button>
                </div>
              )}
            </div>

            {/* Document Content */}
            <div className="flex-1 p-8 md:p-12 overflow-y-auto flex justify-center items-start custom-scrollbar relative">
              {/* Subtle background pattern */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
              
              {generatedLetter ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="bg-white w-full max-w-[21cm] min-h-[29.7cm] p-12 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-200 font-serif text-slate-800 leading-relaxed text-[15px] text-left relative z-10"
                >
                  {/* Container for PDF capture */}
                  <div ref={letterRef} className="p-4" style={{ fontFamily: 'serif' }}>
                    {generatedLetter.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 text-center max-w-sm mt-32 relative z-10">
                  <div className="w-24 h-24 mb-6 rounded-full bg-indigo-50 flex items-center justify-center border border-indigo-100 shadow-inner">
                    <PenTool className="w-10 h-10 text-indigo-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-600 mb-2">Ready to Write</h3>
                  <p className="text-slate-500 leading-relaxed">Fill out the details on the left and click generate to watch your professional letter magically appear here.</p>
                </div>
              )}
            </div >
          </motion.div>
        </div>

      </main>
    </div>
  );
}
