'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProjectModal } from '@/components/shared/portfolio-shared';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '@/data/portfolio-data';

// ============================================================================
// PAGE 3: PORTFOLIO PAGE (Feature #5 Filterable Showcase)
// ============================================================================

function PortfolioPage({ onSelectProject, onNavigate } = {}) {
  const router = useRouter();
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = onNavigate || ((page) => router.push({ contact: '/contact' }[page] || '/'));
  const selectProject = onSelectProject || setSelectedProject;
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Design', 'WordPress', 'Laravel'];

  const filteredProjects =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <>
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E58C4A]">
            /portfolio // SELECTED STUDIO ARCHIVE
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3F1EC] mt-3 leading-[1.1]">
            Digital products &amp; publications built to go the distance.
          </h1>
          <p className="mt-4 text-base text-[#A5B1AB]">
            Click any project card to inspect its architectural challenge, engineering stack, and live impact telemetry.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono border transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#B8F34D] text-[#0B0F0E] border-[#B8F34D] font-semibold'
                  : 'bg-[#101715] text-[#C4CDC7] border-[#22312B] hover:border-[#395047]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => selectProject(project)}
            className="group rounded-3xl bg-[#101715] border border-[#22302B] hover:border-[#B8F34D]/60 overflow-hidden transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div
                className="h-44 p-5 flex flex-col justify-between relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.palette[0]} 0%, ${project.palette[1]} 100%)`
                }}
              >
                {/* Project Thumbnail */}
  {project.image && (
    <img
      src={project.image}
      alt={`${project.title} project preview`}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
    />
  )}
                <div className="flex items-center justify-between relative z-10">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-[#C8D1CC]">
                    {project.year}
                  </span>
                </div>

                <div className="relative z-10">
                  <span className="text-[11px] font-mono text-[#B2BEB8]">
                    {project.secondaryTag}
                  </span>
                  <h2 className="text-xl font-semibold text-[#F3F1EC] group-hover:text-[#B8F34D] transition-colors">
                    {project.title}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm text-[#A5B1AB] leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-4 border-t border-[#1C2924] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#88958E]">
                  {/* {project.metrics[0].label} */}
                </span>
                <p
                  className="text-sm font-mono font-bold"
                  style={{ color: project.accent }}
                >
                  {/* {project.metrics[0].value} */}
                </p>
              </div>
              <span className="text-xs font-mono text-[#D6DDD9] group-hover:text-[#B8F34D] inline-flex items-center gap-1">
                Read Case Study <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Inquiry Prompt */}
      <div className="rounded-3xl bg-[#101715] border border-[#23322C] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-semibold text-[#F3F1EC]">
            Want to see private Laravel repositories or custom WordPress block demos?
          </h3>
          <p className="text-sm text-[#9FA9A3] mt-1">
            We gladly walk prospective partners through live editor experiences on a quick call.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('contact')}
          className="px-6 py-3 rounded-xl bg-[#B8F34D] text-[#0B0F0E] text-sm font-semibold hover:bg-[#c8f76e] shrink-0 cursor-pointer"
        >
          Request a Walkthrough
        </button>
      </div>
    </div>
    <ProjectModal
      project={selectedProject}
      onClose={() => setSelectedProject(null)}
      onInquire={() => navigate('contact')}
    />
    </>
  );
}

export default PortfolioPage;
