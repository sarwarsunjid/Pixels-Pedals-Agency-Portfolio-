// 'use client';

// import React, { useState, useEffect, useRef, useMemo } from 'react';
// import { ArticleReaderModal } from '@/components/shared/portfolio-shared';
// import { Compass, Code2, Bike, Trees, ArrowUpRight, ArrowRight, Sparkles, Layers, Cpu, Globe, CheckCircle2, AlertCircle, Menu, X, Terminal, Mountain, Clock, MapPin, Mail, ChevronRight, Sliders, Activity, Gauge, BookOpen, Send, ExternalLink, Filter, Sun, Wind, Zap, ShieldCheck, Workflow } from 'lucide-react';
// import { SERVICES_DATA, PORTFOLIO_PROJECTS, JOURNAL_POSTS, RIDE_LOGS, TICKER_ITEMS } from '@/data/portfolio-data';

// function JournalPage({ onSelectPost } = {}) {
//   const [selectedPost, setSelectedPost] = useState(null);
//   const selectPost = onSelectPost || setSelectedPost;
//   const [topic, setTopic] = useState('All');
//   const topics = [
//     { label: 'All', icon: BookOpen },
//     { label: 'Programming', icon: Terminal },
//     { label: 'Cycling', icon: Bike },
//     { label: 'Nature', icon: Trees }
//   ];

//   const visiblePosts =
//     topic === 'All'
//       ? JOURNAL_POSTS
//       : JOURNAL_POSTS.filter((p) => p.category === topic);

//   return (
//     <>
//     <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
//       <div className="max-w-3xl">
//         <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6EE7B7]">
//           /journal // PROGRAMMING, CYCLING &amp; NATURE
//         </span>
//         <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3F1EC] mt-3 leading-[1.1]">
//           Field notes from the code editor and the open trail.
//         </h1>
//         <p className="mt-4 text-base sm:text-lg text-[#A5B1AB] leading-relaxed">
//           An ongoing logbook exploring clean Laravel &amp; WordPress architecture, long-distance gravel rides, and lessons in visual calm borrowed from the natural world.
//         </p>
//       </div>

//       {/* Filter Pills */}
//       <div className="flex flex-wrap gap-2.5 border-b border-[#1E2B26] pb-6">
//         {topics.map(({ label, icon: Icon }) => {
//           const active = topic === label;
//           return (
//             <button
//               key={label}
//               type="button"
//               onClick={() => setTopic(label)}
//               className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono inline-flex items-center gap-2 border transition-all cursor-pointer ${
//                 active
//                   ? 'bg-[#B8F34D] text-[#0B0F0E] border-[#B8F34D] font-semibold'
//                   : 'bg-[#101715] text-[#C8D1CC] border-[#23322C] hover:border-[#395047]'
//               }`}
//             >
//               <Icon className="w-4 h-4" />
//               <span>{label}</span>
//             </button>
//           );
//         })}
//       </div>

//       {/* Articles List */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
//         {visiblePosts.map((post) => (
//           <article
//             key={post.id}
//             onClick={() => selectPost(post)}
//             className="group rounded-3xl bg-[#101715] border border-[#22302B] hover:border-[#B8F34D]/60 p-7 sm:p-8 flex flex-col justify-between transition-all cursor-pointer"
//           >
//             <div>
//               <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
//                 <span
//                   className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
//                   style={{ backgroundColor: post.accent }}
//                 >
//                   {post.category}
//                 </span>
//                 <span className="text-xs font-mono text-[#8B9891]">
//                   {post.date} • {post.readTime}
//                 </span>
//               </div>

//               <h2 className="text-xl sm:text-2xl font-semibold text-[#F3F1EC] group-hover:text-[#B8F34D] transition-colors leading-snug">
//                 {post.title}
//               </h2>

//               <p className="mt-3 text-sm sm:text-base text-[#A4B0AA] leading-relaxed">
//                 {post.excerpt}
//               </p>
//             </div>

//             <div className="mt-6 pt-5 border-t border-[#1D2A25] flex items-center justify-between">
//               <span className="text-xs font-mono text-[#87958E] truncate max-w-[65%]">
//                 {post.location}
//               </span>
//               <span className="text-xs font-mono uppercase tracking-wider text-[#F3F1EC] group-hover:text-[#B8F34D] inline-flex items-center gap-1">
//                 Read Essay <ArrowRight className="w-3.5 h-3.5" />
//               </span>
//             </div>
//           </article>
//         ))}
//       </div>
//     </div>
//     <ArticleReaderModal
//       post={selectedPost}
//       onClose={() => setSelectedPost(null)}
//     />
//     </>
//   );
// }

// export default JournalPage;


'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import {
  Compass,
  Code2,
  Bike,
  Trees,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Layers,
  Cpu,
  Globe,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Terminal,
  Mountain,
  Clock,
  MapPin,
  Mail,
  ChevronRight,
  Sliders,
  Activity,
  Gauge,
  BookOpen,
  Send,
  ExternalLink,
  Filter,
  Sun,
  Wind,
  Zap,
  ShieldCheck,
  Workflow
} from 'lucide-react';

import {
  SERVICES_DATA,
  PORTFOLIO_PROJECTS,
  JOURNAL_POSTS,
  RIDE_LOGS,
  TICKER_ITEMS
} from '@/data/portfolio-data';

function JournalPage() {
  const [topic, setTopic] = useState('All');

  const topics = [
    { label: 'All', icon: BookOpen },
    { label: 'Programming', icon: Terminal },
    { label: 'Cycling', icon: Bike },
    { label: 'Nature', icon: Trees }
  ];

  const visiblePosts =
    topic === 'All'
      ? JOURNAL_POSTS
      : JOURNAL_POSTS.filter((p) => p.category === topic);

  return (
    <>
      <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">

        <div className="max-w-3xl">

          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6EE7B7]">
            /journal // PROGRAMMING, CYCLING &amp; NATURE
          </span>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3F1EC] mt-3 leading-[1.1]">
            Field notes from the code editor and the open trail.
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#A5B1AB] leading-relaxed">
            An ongoing logbook exploring clean Laravel &amp; WordPress architecture, long-distance gravel rides, and lessons in visual calm borrowed from the natural world.
          </p>

        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2.5 border-b border-[#1E2B26] pb-6">

          {topics.map(({ label, icon: Icon }) => {

            const active = topic === label;

            return (
              <button
                key={label}
                type="button"
                onClick={() => setTopic(label)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono inline-flex items-center gap-2 border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B8F34D] text-[#0B0F0E] border-[#B8F34D] font-semibold'
                    : 'bg-[#101715] text-[#C8D1CC] border-[#23322C] hover:border-[#395047]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            );

          })}

        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

          {visiblePosts.map((post) => (

            <Link
              href={`/journal/${post.id}`}
              key={post.id}
              className="group rounded-3xl bg-[#101715] border border-[#22302B] hover:border-[#B8F34D]/60 p-7 sm:p-8 flex flex-col justify-between transition-all cursor-pointer"
            >

              <div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">

                  <span
                    className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                    style={{ backgroundColor: post.accent }}
                  >
                    {post.category}
                  </span>

                  <span className="text-xs font-mono text-[#8B9891]">
                    {post.date} • {post.readTime}
                  </span>

                </div>

                <h2 className="text-xl sm:text-2xl font-semibold text-[#F3F1EC] group-hover:text-[#B8F34D] transition-colors leading-snug">
                  {post.title}
                </h2>

                <p className="mt-3 text-sm sm:text-base text-[#A4B0AA] leading-relaxed">
                  {post.excerpt}
                </p>

              </div>

              <div className="mt-6 pt-5 border-t border-[#1D2A25] flex items-center justify-between">

                <span className="text-xs font-mono text-[#87958E] truncate max-w-[65%]">
                  {post.location}
                </span>

                <span className="text-xs font-mono uppercase tracking-wider text-[#F3F1EC] group-hover:text-[#B8F34D] inline-flex items-center gap-1">
                  Read Essay
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </>
  );
}

export default JournalPage;
