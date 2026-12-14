import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { projects } from '../../data';
import ProjectCard from '../ProjectCard';
import SectionHead from '../SectionHead';

const ease = [0.16, 1, 0.3, 1];
const pad = (n) => String(n).padStart(2, '0');
const cleanTitle = (t) => t.replace(/\.$/, '').split(/\s[—-]\s/)[0];

const categories = [
  { id: 'all', label: 'Everything' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'desktop', label: 'Desktop' },
];

function getCategory(project) {
  const str = (project.tags || []).join(' ').toLowerCase();
  if (str.includes('native') || str.includes('expo')) return 'mobile';
  if (str.includes('tauri') || str.includes('rust')) return 'desktop';
  return 'web';
}

export default function Projects() {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const previewRef = useRef(null);

  const filteredProjects = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => getCategory(p) === filter)),
    [filter]
  );

  const visibleProjects = useMemo(
    () =>
      viewMode === 'grid' && filter === 'all' && !showAll
        ? filteredProjects.slice(0, 6)
        : filteredProjects,
    [filteredProjects, viewMode, filter, showAll]
  );

  // Cursor-trailing preview for the Index view
  useEffect(() => {
    if (viewMode !== 'list') return;
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
    };
    const tick = () => {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('mousemove', move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
    };
  }, [viewMode]);

  // ESC & scroll lock for Case Study Drawer
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="work" className="py-24 sm:py-32 scroll-mt-10">
      <SectionHead n={3}>
        Selected <em>work</em>
      </SectionHead>

      {/* Typographic controls: filters on the left with shared layoutId underline, view switch on the right */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
        <div className="flex flex-wrap items-baseline gap-x-7 gap-y-2" role="tablist" aria-label="Filter projects">
          {categories.map((cat) => {
            const count =
              cat.id === 'all'
                ? projects.length
                : projects.filter((p) => getCategory(p) === cat.id).length;
            if (!count) return null;
            const selected = filter === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setFilter(cat.id);
                  setActive(null);
                }}
                className={`relative pb-1 font-serif text-2xl sm:text-3xl transition-colors duration-300 cursor-pointer ${
                  selected ? 'italic text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {cat.label}
                <sup className="font-sans not-italic text-[10px] ml-1 tabular-nums">
                  {String(count).padStart(2, '0')}
                </sup>
                {selected && (
                  <motion.span
                    layoutId="projectFilterUnderline"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-x-0 bottom-0 h-px bg-fg"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-baseline gap-3 text-sm">
          <span className="text-muted">View</span>
          {['grid', 'list'].map((m, i) => (
            <span key={m} className="flex items-baseline gap-3">
              {i > 0 && <span className="text-muted">/</span>}
              <button
                onClick={() => setViewMode(m)}
                aria-pressed={viewMode === m}
                className={`cursor-pointer ${
                  viewMode === m ? 'font-serif italic text-lg text-fg' : 'link text-muted hover:text-fg'
                }`}
              >
                {m === 'grid' ? 'Gallery' : 'Index'}
              </button>
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div
            key={`grid-${filter}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.55, ease }}
          >
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-12 md:gap-y-20">
              {visibleProjects.map((project, index) => {
                const featured = filter === 'all' && index === 0;
                return (
                  <motion.div
                    key={project.title}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.75, delay: (index % 2) * 0.1, ease }}
                    className={featured ? 'md:col-span-2' : index % 2 === 0 ? 'md:mt-24' : ''}
                  >
                    <ProjectCard
                      index={index}
                      {...project}
                      featured={featured}
                      onSelect={() => setSelectedProject({ ...project, index })}
                    />
                  </motion.div>
                );
              })}
            </div>

            {filter === 'all' && filteredProjects.length > 6 && (
              <div className="mt-14 sm:mt-20 pt-8 border-t border-line flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="group inline-flex items-center gap-3 px-6 py-3 rounded-full border border-line hover:border-fg hover:bg-fg hover:text-bg transition-all cursor-pointer"
                >
                  <span className="font-serif italic text-xl leading-none">
                    {showAll
                      ? 'Show fewer projects'
                      : `View all ${filteredProjects.length} projects`}
                  </span>
                  <span className="font-mono text-xs">
                    {showAll ? '↑' : `+${filteredProjects.length - 6}`}
                  </span>
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.ul
            key={`list-${filter}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease }}
            className="group/list border-t border-line"
            onMouseLeave={() => setActive(null)}
          >
            {filteredProjects.map((project, index) => (
              <li
                key={project.title}
                className="transition-opacity duration-500 group-hover/list:opacity-30 hover:opacity-100!"
              >
                <ProjectCard
                  index={index}
                  {...project}
                  mode="list"
                  onHover={() => setActive(index)}
                  onSelect={() => setSelectedProject({ ...project, index })}
                />
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Floating preview for the Index view (pointer devices only) */}
      {viewMode === 'list' && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-40 hidden md:block w-80 aspect-[16/10] rounded-xl overflow-hidden transition-[opacity,scale] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${
            active === null ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
          }`}
        >
          {filteredProjects.map((project, index) => (
            <img
              key={project.title}
              src={project.image}
              alt=""
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                active === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
      )}

      {/* Editorial Case Study Slide-Over Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
              aria-hidden="true"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease }}
              className="absolute inset-y-0 right-0 w-full max-w-2xl bg-bg text-fg border-l border-line flex flex-col shadow-[-30px_0_80px_rgba(0,0,0,0.3)] overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-5 border-b border-line bg-bg/95 backdrop-blur-md">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted tabular-nums">
                  Case Study · № {pad(selectedProject.index + 1)}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line hover:border-fg hover:bg-fg hover:text-bg transition-colors text-xs font-mono cursor-pointer"
                  aria-label="Close case study"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8">
                <div>
                  {selectedProject.image && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-line/30">
                      <img
                        src={selectedProject.image}
                        alt={`${cleanTitle(selectedProject.title)} preview`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="mt-7">
                    <p className="font-mono text-xs text-muted uppercase tracking-widest">
                      {selectedProject.year} · {getCategory(selectedProject)}
                    </p>
                    <h3 className="font-serif text-4xl sm:text-5xl leading-[1.02] tracking-[-0.02em] mt-2">
                      {cleanTitle(selectedProject.title)}
                    </h3>
                    {selectedProject.title !== cleanTitle(selectedProject.title) && (
                      <p className="font-serif italic text-lg text-muted mt-1.5">
                        {selectedProject.title}
                      </p>
                    )}
                  </div>

                  <p className="mt-6 text-base text-fg/90 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  {selectedProject.highlights?.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-line">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-4">
                        Key Highlights &amp; Outcomes
                      </p>
                      <ul className="space-y-3">
                        {selectedProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm text-fg/90 leading-relaxed">
                            <Check className="w-4 h-4 text-fg shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t border-line">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
                      Stack &amp; Capabilities
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full border border-line bg-fg/[0.03] font-mono text-xs text-fg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Drawer Footer Actions */}
                <div className="pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4">
                  {selectedProject.link && selectedProject.link !== '#' ? (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-xl border border-fg bg-fg text-bg hover:bg-transparent hover:text-fg transition-all"
                    >
                      <span className="font-serif italic text-xl leading-none">
                        Visit project
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-muted">
                      Private client / offline deployment
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      window.dispatchEvent(new CustomEvent('open-pricing-page'));
                    }}
                    className="link font-serif italic text-xl text-fg cursor-pointer"
                  >
                    Build something similar →
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
