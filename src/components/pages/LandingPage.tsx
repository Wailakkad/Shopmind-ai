import React, { useState } from 'react';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import GoldenOrb from '../shared/GoldenOrb';
import { Button } from '../ui/Button';
import { Sparkles, MessageSquare, Search, ShoppingBag, Eye, HelpCircle } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (route: string, state?: any) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [demoQuery, setDemoQuery] = useState('');

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoQuery.trim()) return;
    // Route to chat and pre-init sequence with the typing text query!
    onNavigate('/chat', { initialQuery: demoQuery.trim() });
  };

  const handleChipClick = (text: string) => {
    onNavigate('/chat', { initialQuery: text });
  };

  return (
    <div className="min-h-screen bg-bg-base flex flex-col justify-between selection:bg-gold-primary/20 selection:text-gold-primary">
      {/* Navigation header */}
      <Navbar onNavigate={onNavigate} />

      {/* Main body content wrapper segment */}
      <main className="flex-grow flex flex-col gap-28 pb-20 overflow-hidden">
        
        {/* HERO HEADER REGION */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 flex flex-col items-center justify-center text-center max-w-4xl mx-auto w-full gap-8">
          
          {/* Animated 3D Shimmering Golden Orb Hero piece */}
          <div className="relative mb-4">
            <GoldenOrb size="lg" />
          </div>

          {/* Headline Display Text */}
          <div className="flex flex-col gap-4">
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.1] text-text-primary">
              Find anything by <br />
              describing <span className="bg-gradient-to-r from-gold-bright to-gold-primary bg-clip-text text-transparent underline decoration-gold-primary/40 underline-offset-4">it</span>
            </h1>
            <p className="max-w-xl mx-auto text-sm sm:text-base text-text-secondary select-none leading-relaxed">
              No keywords. No tedious filters. Just describe exactly what you are dreaming of in natural, humble language, and ShopMind AI finds your ideal product instantly.
            </p>
          </div>

          {/* Demo search input console card form */}
          <form
            onSubmit={handleDemoSubmit}
            className="w-full max-w-2xl bg-bg-surface border border-border-medium rounded-2xl flex items-center gap-3 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.65)] hover:border-gold-primary/30 transition-all focus-within:border-gold-primary/60 outline-none"
          >
            <input
              type="text"
              placeholder="Try: warm jacket under $120 for my mom..."
              value={demoQuery}
              onChange={(e) => setDemoQuery(e.target.value)}
              className="flex-grow bg-transparent text-text-primary text-sm placeholder:text-text-muted outline-none"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="px-5 py-2.5 rounded-[8px] transform hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-1 bg-gradient-to-r from-gold-primary to-gold-deep cursor-pointer"
            >
              <Search size={14} />
              <span className="hidden xs:inline">Search</span>
            </Button>
          </form>

          {/* Quick action suggestion tags */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 select-none -mt-2">
            <span className="text-xs text-text-muted font-medium uppercase tracking-wider mr-1">Hot Prompts:</span>
            {[
              'waterproof hiking boots',
              'small gift for coffee lover',
              'ergonomic office chair',
            ].map((chip) => (
              <button
                key={chip}
                onClick={() => handleChipClick(chip)}
                className="text-xs text-gold-primary bg-gold-primary/5 hover:bg-gold-primary/15 border border-gold-primary/20 hover:border-gold-primary/35 rounded-full px-3 py-1.5 transition-colors duration-150 cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-10">
          <div className="text-center">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white uppercase select-none">
              How it works
            </h2>
            <div className="w-12 h-1 bg-gold-primary mx-auto mt-3 rounded-full" />
          </div>

          {/* 3 Step panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Step 1 */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-8 flex flex-col gap-5 hover:border-border-medium transition-all group">
              <div className="flex justify-between items-start select-none">
                <span className="font-mono text-3xl font-bold text-text-muted group-hover:text-gold-primary transition-colors duration-200">
                  01
                </span>
                <div className="p-3 bg-bg-hover text-gold-primary rounded-xl">
                  <MessageSquare size={20} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-lg text-text-primary">Describe it</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Type exactly what you are searching for in standard, natural sentences — as if conversing with a knowledgeable personal sales shopper.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-8 flex flex-col gap-5 hover:border-border-medium transition-all group">
              <div className="flex justify-between items-start select-none">
                <span className="font-mono text-3xl font-bold text-text-muted group-hover:text-gold-primary transition-colors duration-200">
                  02
                </span>
                <div className="p-3 bg-bg-hover text-gold-primary rounded-xl">
                  <Search size={20} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-lg text-text-primary">AI Searches</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Our core RAG pipeline embeds your parameters, retrieves relevant matches from vector indexes, and curates customized product summaries instantly.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-8 flex flex-col gap-5 hover:border-border-medium transition-all group">
              <div className="flex justify-between items-start select-none">
                <span className="font-mono text-3xl font-bold text-text-muted group-hover:text-gold-primary transition-colors duration-200">
                  03
                </span>
                <div className="p-3 bg-bg-hover text-gold-primary rounded-xl">
                  <ShoppingBag size={20} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-lg text-text-primary">You Buy</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Examine beautiful detail sheets containing sizes, specifications, and prices. Purchase through external catalog hooks securely in moments.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* POWERFUL FEATURES REGION */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-10">
          <div className="text-center">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white uppercase select-none">
              Powerful Features
            </h2>
            <div className="w-12 h-1 bg-gold-primary mx-auto mt-3 rounded-full" />
          </div>

          {/* 2x2 Grid block */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Feature 1 */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-6 flex gap-5 hover:border-border-medium transition-all items-start">
              <div className="p-3 bg-bg-hover text-gold-primary rounded-xl mt-0.5 flex-shrink-0">
                <Sparkles size={18} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-base text-text-primary">RAG Vector Search</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Harnesses advanced dense vector embeds to match product metadata descriptions semantically over simple lexical keyword indexing.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-6 flex gap-5 hover:border-border-medium transition-all items-start">
              <div className="p-3 bg-bg-hover text-gold-primary rounded-xl mt-0.5 flex-shrink-0">
                <Eye size={18} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-base text-text-primary">Visual Product results</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Avoid wall-of-text list views. Explore premium visual recommendation cards outlining pricing lines, ratings, and color arrays immediately.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-6 flex gap-5 hover:border-border-medium transition-all items-start">
              <div className="p-3 bg-bg-hover text-gold-primary rounded-xl mt-0.5 flex-shrink-0">
                <HelpCircle size={18} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-base text-text-primary">Follow-up Questions</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Refine details naturally. Instruct the assistant to review colors, compare weights, or locate price limits inside the current chat thread dynamically.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-[#121212] border border-gold-primary/20 rounded-2xl p-6 flex gap-5 hover:border-gold-primary/45 transition-all items-start shadow-[0_4px_16px_rgba(201,168,50,0.02)]">
              <div className="p-3 bg-gold-primary/10 text-gold-primary rounded-xl mt-0.5 flex-shrink-0">
                <ShoppingBag size={18} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-base text-gold-primary">Instant Answers</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Eliminate loading lag. Get immediate, synthesized product matches back instantly without navigating countless pages or complex filters.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* WHY RAG MATTERS — RAG vs Traditional Search */}
        <section id="why-rag" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-10">
          <div className="text-center">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white uppercase select-none">
              Why RAG Matters
            </h2>
            <div className="w-12 h-1 bg-gold-primary mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Traditional Search */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-8 flex flex-col gap-5 hover:border-red-900/40 transition-all">
              <div className="flex justify-between items-start select-none">
                <span className="font-mono text-3xl font-bold text-red-500/60 group-hover:text-gold-primary transition-colors duration-200">
                  &#x2716;
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-lg text-text-primary">Traditional Search</h3>
                <ul className="text-sm text-text-secondary leading-relaxed space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500/60 mt-0.5">&#x2716;</span>
                    <span>Exact keyword matching &mdash; &ldquo;winter jacket&rdquo; won&rsquo;t find &ldquo;warm parka&rdquo;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500/60 mt-0.5">&#x2716;</span>
                    <span>Zero understanding of intent, context, or synonyms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500/60 mt-0.5">&#x2716;</span>
                    <span>Rigid tag filters &mdash; miss relevant results if tags are incomplete</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500/60 mt-0.5">&#x2716;</span>
                    <span>No natural language &mdash; users must guess the &ldquo;right&rdquo; keywords</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* RAG Search */}
            <div className="bg-bg-surface border border-gold-primary/20 rounded-2xl p-8 flex flex-col gap-5 hover:border-gold-primary/45 transition-all shadow-[0_4px_16px_rgba(201,168,50,0.04)]">
              <div className="flex justify-between items-start select-none">
                <span className="font-mono text-3xl font-bold text-gold-primary">&#x2714;</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-lg text-gold-primary">RAG Vector Search</h3>
                <ul className="text-sm text-text-secondary leading-relaxed space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-primary mt-0.5">&#x2714;</span>
                    <span>Semantic understanding &mdash; &ldquo;warm coat for mom&rdquo; matches earth-tone parkas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-primary mt-0.5">&#x2714;</span>
                    <span>Dense vector embeddings capture meaning, not just literal words</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-primary mt-0.5">&#x2714;</span>
                    <span>Cosine similarity ranks results by actual relevance to the query</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-primary mt-0.5">&#x2714;</span>
                    <span>Natural language input &mdash; describe, don&rsquo;t filter</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* RAG Pipeline visualization card */}
          <div className="bg-bg-surface/60 border border-border-subtle rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="text-center">
              <h3 className="font-display font-semibold text-base text-text-primary uppercase tracking-wider">How The RAG Pipeline Works</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center text-xs">
              <div className="bg-bg-elevated border border-border-subtle rounded-xl p-4 flex flex-col items-center gap-2">
                <span className="text-gold-primary font-bold text-base">1</span>
                <span className="text-text-primary font-semibold">Embed Query</span>
                <span className="text-text-muted leading-relaxed">User query &rarr; dense vector (NVIDIA NIM)</span>
              </div>
              <div className="bg-bg-elevated border border-border-subtle rounded-xl p-4 flex flex-col items-center gap-2">
                <span className="text-gold-primary font-bold text-base">2</span>
                <span className="text-text-primary font-semibold">Vector Search</span>
                <span className="text-text-muted leading-relaxed">Cosine similarity &rarr; top-K matches (Pinecone)</span>
              </div>
              <div className="bg-bg-elevated border border-border-subtle rounded-xl p-4 flex flex-col items-center gap-2">
                <span className="text-gold-primary font-bold text-base">3</span>
                <span className="text-text-primary font-semibold">Retrieve Context</span>
                <span className="text-text-muted leading-relaxed">Fetch full product metadata from database</span>
              </div>
              <div className="bg-bg-elevated border border-border-subtle rounded-xl p-4 flex flex-col items-center gap-2">
                <span className="text-gold-primary font-bold text-base">4</span>
                <span className="text-text-primary font-semibold">Generate Answer</span>
                <span className="text-text-muted leading-relaxed">LLM synthesizes natural language response</span>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer credits block */}
      <Footer />
    </div>
  );
};

export default LandingPage;
