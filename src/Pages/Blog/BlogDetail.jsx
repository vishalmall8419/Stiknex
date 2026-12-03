import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Calendar, Tag, Languages, Sparkles, Zap, BookOpen, Clock } from 'lucide-react';
import LazyImage from '../../Component/LazyImage';
import PageSEO from '../../Component/SEO/PageSEO';
import { useAppContext } from '../../context/AppContext';
import { FOUNDER_PROFILE_LINKS } from '../../utils/entitySchema';

const StudioBackground = React.memo(() => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#f7f5ff] dark:bg-[#080a18] transition-colors duration-300">
    <div className="absolute inset-0 bg-gradient-to-b from-[#ede9fe]/70 via-[#f8f7ff]/80 to-white dark:from-[#0f1129] dark:via-[#090b1a] dark:to-[#060814]"></div>
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(165,180,252,0.35),rgba(216,180,254,0.2)_40%,transparent_75%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.25),rgba(168,85,247,0.15)_40%,transparent_75%)] pointer-events-none"></div>
    <div className="absolute inset-0 bg-[radial-gradient(#c7d2fe_1.2px,transparent_1.2px)] dark:bg-[radial-gradient(#334155_1.2px,transparent_1.2px)] [background-size:26px_26px] opacity-40 dark:opacity-30"></div>
  </div>
));

const BlogDetail = () => {
  const { id } = useParams();
  const { darkMode, toggleDarkMode } = useAppContext();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedContent, setTranslatedContent] = useState(null);

  const translateText = async (text) => {
    if (!text.trim()) return '';
    try {
      const res = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=' + encodeURIComponent(text));
      const data = await res.json();
      return data[0].map(item => item[0]).join('');
    } catch (e) {
      console.error('Translation error:', e);
      return text;
    }
  };

  const handleTranslate = async () => {
    if (translatedContent) {
      setTranslatedContent(null);
      return;
    }
    
    setIsTranslating(true);
    try {
      const tTitle = await translateText(post.title);
      const tDesc = await translateText(post.briefDescription);
      
      const paragraphs = post.fullContent.split('\n');
      const tParagraphs = [];
      
      // Translate in batches to avoid overwhelming the free API
      for (let i = 0; i < paragraphs.length; i++) {
        tParagraphs.push(await translateText(paragraphs[i]));
      }
      
      setTranslatedContent({
        title: tTitle,
        briefDescription: tDesc,
        fullContent: tParagraphs.join('\n')
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsTranslating(false);
    }
  };

  useEffect(() => {
    fetch(`/api/blogs?slug=${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to load");
        return res.json();
      })
      .then(data => {
        if (data) {
          setPost({
            id: data.slug,
            title: data.title,
            briefDescription: data.excerpt,
            metaTitle: data.metaTitle || data.title,
            metaDescription: data.metaDescription || data.excerpt,
            fullContent: data.content,
            image: data.imageUrl,
            category: data.category || "Productivity",
            keywords: data.keywords
              ? (Array.isArray(data.keywords) ? data.keywords.flatMap(k => String(k).split(',')) : String(data.keywords).split(','))
                  .map(k => k.trim().replace(/^#+/, ''))
                  .filter(Boolean)
              : [],
            wordCount: data.wordCount || (data.content ? data.content.split(/\s+/).length : 0),
            publishedAt: data.publishedAt
          });
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading blog details:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader2 size={48} className="animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-6 text-center">
        <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-4">Article Not Found</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md">We couldn't find the article you're looking for. It might have been removed or the URL is incorrect.</p>
        <Link to="/blog" className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors">
          Back to Blog
        </Link>
      </div>
    );
  }

  const coverImage = post.image || '';

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100 selection:bg-indigo-500/30 font-sans pb-16 w-full max-w-full overflow-x-clip">
      <PageSEO title={post.metaTitle || post.title} description={post.metaDescription || post.briefDescription} image={post.image || undefined} path={`/blog/${id}`} type="article" datePublished={post.publishedAt} noIndex={post.noIndex ? "noindex, follow" : false} />
      <StudioBackground />

      {/* Desktop Navigation Pill */}
      <nav className="hidden md:flex fixed top-5 left-1/2 -translate-x-1/2 z-50 px-6 py-2.5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/60 dark:border-slate-800/60 rounded-full shadow-lg items-center gap-6">
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <img src="/logo.png" alt="Stiknex Logo" className="w-7 h-7 object-contain group-hover:scale-105 transition-transform" />
          <span className="font-black text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">Stiknex</span>
        </Link>
        <div className="flex items-center gap-2 shrink-0 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link to="/sticky-notes" className="px-3 py-1.5 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap">Sticky Notes</Link>
          <Link to="/online-notebook" className="px-3 py-1.5 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap">Notepad</Link>
          <Link to="/whiteboard" className="px-3 py-1.5 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap">Whiteboard</Link>
          <Link to="/tools" className="px-3 py-1.5 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap">Tools</Link>
          <Link to="/blog" className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 font-semibold whitespace-nowrap">Blog</Link>
          <Link to="/about" className="px-3 py-1.5 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap">About</Link>
        </div>
        <div className="flex items-center gap-2 shrink-0 pl-2 border-l border-slate-200 dark:border-slate-800">
          <button onClick={toggleDarkMode} className="p-2 rounded-full text-slate-600 dark:text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer" title="Toggle Dark Mode">
            {darkMode ? <Sparkles size={16} /> : <Zap size={16} />}
          </button>
        </div>
      </nav>



      <main className="pt-24 sm:pt-28 md:pt-36 px-4 sm:px-6 max-w-4xl mx-auto relative z-10 w-full overflow-x-clip">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-8 w-full">
          <Link to="/blog" className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold hover:-translate-x-2 transition-transform text-sm sm:text-base shrink-0">
            <ArrowLeft size={18} /> Back to Articles
          </Link>
          
          <button 
            onClick={handleTranslate}
            disabled={isTranslating}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400 font-bold hover:bg-orange-200 dark:hover:bg-orange-500/30 transition-colors shadow-sm disabled:opacity-70 text-xs sm:text-sm shrink-0 self-start sm:self-auto"
          >
            {isTranslating ? <Loader2 size={16} className="animate-spin" /> : <Languages size={16} />}
            {isTranslating ? "Translating..." : (translatedContent ? "Read in English" : "Read in Hindi (हिंदी)")}
          </button>
        </div>
        
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} className="w-full">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Calendar size={14} /> {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            {post.wordCount > 0 && (
              <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/50">
                <BookOpen size={14} /> {post.wordCount.toLocaleString()} words
              </span>
            )}
            <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Clock size={14} /> {Math.ceil((post.wordCount || 3000) / 200)} min read
            </span>
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-slate-900 dark:text-white break-words">
            {translatedContent ? translatedContent.title : post.title}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 font-light leading-relaxed mb-10 break-words">
            {translatedContent ? translatedContent.briefDescription : post.briefDescription}
          </p>
        </motion.div>

        {coverImage && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full h-[30vh] sm:h-[45vh] md:h-[55vh] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-12 border border-slate-200/50 dark:border-slate-800/50"
          >
            <LazyImage src={coverImage} alt={post.title} className="w-full h-full object-cover" />
          </motion.div>
        )}

        <motion.article 
          initial={{ opacity: 0, y: 40 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl border border-white/50 dark:border-slate-800/80 shadow-md text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed space-y-6 break-words overflow-x-clip"
        >
          {(translatedContent ? translatedContent.fullContent : post.fullContent).split('\n').map((paragraph, idx) => {
            const trimmed = paragraph.trim();
            if (!trimmed) return null;

            // Handle H2 with matching TOC anchor ID
            if (trimmed.startsWith("## ")) {
              const rawHeading = trimmed.replace(/^##\s+/, '').replace(/[*_#]/g, '').trim();
              const headingId = rawHeading.toLowerCase().replace(/^[\d.]+\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
              return (
                <h2 
                  id={headingId} 
                  key={idx} 
                  className="scroll-mt-28 text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-10 sm:mt-12 mb-4 pb-2 border-b border-slate-200/60 dark:border-slate-800/60 break-words"
                >
                  {rawHeading}
                </h2>
              );
            }

            // Handle H3 with matching TOC anchor ID
            if (trimmed.startsWith("### ")) {
              const rawHeading = trimmed.replace(/^###\s+/, '').replace(/[*_#]/g, '').trim();
              const headingId = rawHeading.toLowerCase().replace(/^[\d.]+\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
              return (
                <h3 
                  id={headingId} 
                  key={idx} 
                  className="scroll-mt-28 text-lg sm:text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 mt-6 sm:mt-8 mb-3 break-words"
                >
                  {rawHeading}
                </h3>
              );
            }

            // Handle H1 if present in body
            if (trimmed.startsWith("# ")) {
              return null; // Skip H1 since it's already rendered above as post.title
            }

            // Handle list item
            if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
              let itemHtml = trimmed.slice(2).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
              itemHtml = itemHtml.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, text, url) => {
                const isInternal = url.startsWith('/') || url.includes('stiknex.site');
                const target = isInternal ? '' : "target='_blank' rel='noopener noreferrer'";
                return `<a href='${url}' class='text-indigo-600 dark:text-indigo-400 font-bold underline underline-offset-4 hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors [overflow-wrap:anywhere] break-words' ${target}>${text}</a>`;
              });
              return (
                <li key={idx} className="ml-4 sm:ml-6 list-disc text-base sm:text-lg text-slate-700 dark:text-slate-300 mb-2 break-words" dangerouslySetInnerHTML={{ __html: itemHtml }} />
              );
            }

            // Standard paragraphs with formatting
            let html = trimmed.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
            html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, text, url) => {
              const isInternal = url.startsWith('/') || url.includes('stiknex.site');
              const target = isInternal ? '' : "target='_blank' rel='noopener noreferrer'";
              return `<a href='${url}' class='text-indigo-600 dark:text-indigo-400 font-bold underline underline-offset-4 hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors [overflow-wrap:anywhere] break-words' ${target}>${text}</a>`;
            });

            return <p key={idx} className="mb-6 last:mb-0 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300 break-words" dangerouslySetInnerHTML={{ __html: html }} />;
          })}

          {post.keywords && post.keywords.length > 0 && (
            <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2 not-prose max-w-full overflow-hidden">
              <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mr-2 font-medium text-sm shrink-0">
                <Tag size={16} /> Tags:
              </span>
              {post.keywords.map((kw, i) => (
                <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 [overflow-wrap:anywhere] break-words max-w-full">
                  #{kw}
                </span>
              ))}
            </div>
          )}

          {/* Author Box */}
          <aside
            aria-label="About the author"
            className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 not-prose"
          >
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              Written by Vishal Mall
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <Link to="/about" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                About Vishal Mall
              </Link>
              {FOUNDER_PROFILE_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </aside>
        </motion.article>
      </main>

      {/* Global Clean Footer */}
      <footer className="mt-20 py-12 px-6 border-t border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 text-center relative z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap justify-center gap-5">
            <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link>
            <Link to="/sticky-notes" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Sticky Notes</Link>
            <Link to="/online-notebook" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Notepad</Link>
            <Link to="/whiteboard" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Whiteboard</Link>
            <Link to="/tools" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Tools</Link>
            <Link to="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</Link>
          </div>
          <div>
            <a href="https://vishalmall.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-bold mr-3">
              Developer
            </a>
            <span>&copy; {new Date().getFullYear()} Stiknex. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogDetail;
