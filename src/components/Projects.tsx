import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react';
import {
  ASSETS,
  CASE_STUDY_LENS,
  PROJECTS,
  PROJECTS_INTRO,
  PROJECTS_IN_PROGRESS_NOTE,
  type ProjectItem,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const leadShot = project.screenshots[0];

  return (
    <article className="interactive-card group flex flex-col border border-[#DED4C5] bg-[#FFFDFA] hover:border-[#6E2130]">
      {leadShot ? (
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE3D6]">
          <img
            src={leadShot.src}
            alt={leadShot.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
        <div>
          <p className="text-[12.5px] font-medium text-[#6E2130]">
            {project.status}
            {project.year ? (
              <>
                <span aria-hidden="true" className="mx-2 text-[#B08456]">
                  ·
                </span>
                <span className="tabular-nums text-[#6C6158]">{project.year}</span>
              </>
            ) : null}
          </p>

          <h3 className="mt-2 font-serif text-[26px] font-medium leading-[1.2] text-[#1C1817]">
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] leading-[1.65] text-[#4B433E]">
            {project.description}
          </p>

          {project.technologies.length > 0 && (
            <p className="mt-4 text-[13px] text-[#6C6158]">
              {project.technologies.join(' · ')}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFE7DC] pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1C1817] hover:text-[#6E2130] transition-colors cursor-pointer"
          >
            <span>See project details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-4 text-[13px]">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4B433E] hover:text-[#6E2130] transition-colors"
              >
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4B433E] hover:text-[#6E2130] transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1817]/60 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#DED4C5] bg-[#FAF6F0] p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DED4C5] pb-5">
          <div>
            <p className="text-[12.5px] font-medium text-[#6E2130]">
              {project.status}
              {project.year ? ` · ${project.year}` : ''}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-serif text-[32px] font-medium leading-[1.15] text-[#1C1817]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#DED4C5] text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 space-y-7 text-[15.5px] leading-[1.72] text-[#3B3430]">
          <div>
            <h4 className="text-[13px] font-medium text-[#6C6158]">Overview</h4>
            <p className="mt-1.5">{project.description}</p>
          </div>

          <div className="grid grid-cols-1 gap-7 border-t border-[#EAE1D5] pt-6 sm:grid-cols-2">
            <div>
              <h4 className="text-[13px] font-medium text-[#6C6158]">Problem Addressed</h4>
              <p className="mt-1.5 text-[15px]">{project.problemAddressed}</p>
            </div>
            <div>
              <h4 className="text-[13px] font-medium text-[#6C6158]">My Contribution</h4>
              <p className="mt-1.5 text-[15px]">{project.contribution}</p>
            </div>
          </div>

          {project.technologies.length > 0 && (
            <div className="border-t border-[#EAE1D5] pt-6">
              <h4 className="text-[13px] font-medium text-[#6C6158]">Technologies Used</h4>
              <p className="mt-2 text-[15px] text-[#1C1817]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          )}

          {project.screenshots.length > 0 && (
            <div className="space-y-4 border-t border-[#EAE1D5] pt-6">
              <h4 className="text-[13px] font-medium text-[#6C6158]">Screenshots</h4>
              <div className="grid grid-cols-1 gap-4">
                {project.screenshots.map((shot) => (
                  <figure key={shot.src}>
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      referrerPolicy="no-referrer"
                      className="w-full border border-[#DED4C5] object-cover"
                    />
                    {shot.caption && (
                      <figcaption className="mt-2 text-[12.5px] text-[#6C6158]">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}

          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-4 border-t border-[#EAE1D5] pt-6">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#1C1817] px-5 py-2 text-[13.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#6E2130] px-5 py-2 text-[13.5px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors"
                >
                  <span>Live Demonstration</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [deskError, setDeskError] = useState(false);
  const [activeLensId, setActiveLensId] = useState(CASE_STUDY_LENS[0].id);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const activeLens =
    CASE_STUDY_LENS.find((item) => item.id === activeLensId) ?? CASE_STUDY_LENS[0];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      id="projects"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="05"
            title="Projects & Development"
            subtitle="What I’m building & learning along the way"
            description={PROJECTS_INTRO}
          />
        </Reveal>

        {PROJECTS.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <Reveal>
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
              className="relative grid grid-cols-1 items-stretch overflow-hidden border border-[#DED4C5] bg-[#FFFDFA] shadow-[0_18px_42px_rgba(28,24,23,0.06)] lg:grid-cols-12"
            >
              {/* Soft cursor-following ambient spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: spot.active ? 1 : 0,
                  background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(176,132,86,0.11), transparent 60%)`,
                }}
              />

              <div className="group relative aspect-[4/3] overflow-hidden bg-[#ECE3D6] lg:col-span-5 lg:aspect-auto lg:min-h-[420px]">
                {!deskError ? (
                  <img
                    src={ASSETS.researchDesk}
                    alt="Quiet minimalist study desk with a closed burgundy notebook and ceramic cup in natural morning light"
                    referrerPolicy="no-referrer"
                    onError={() => setDeskError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <Layers className="h-8 w-8 text-[#6E2130]/70" aria-hidden="true" />
                    <p className="mt-3 font-serif text-xl italic text-[#4B433E]">
                      Work in development
                    </p>
                  </div>
                )}
              </div>

              <div className="paper-grain-surface relative z-10 flex flex-col justify-between p-8 sm:p-10 lg:col-span-7 lg:p-12">
                <div>
                  <p className="text-[12.5px] font-medium text-[#6E2130]">
                    Active Development
                  </p>
                  <h3 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-[1.12] text-[#1C1817]">
                    Projects in Progress
                  </h3>
                  <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.72] text-[#4B433E]">
                    {PROJECTS_IN_PROGRESS_NOTE}
                  </p>
                </div>

                {/* Interactive case-study lens switcher */}
                <div className="mt-9 border-t border-[#E4DACB] pt-6">
                  <p className="text-[12.5px] font-medium text-[#6C6158]">
                    How I usually think through a project
                  </p>
                  <div
                    role="tablist"
                    aria-label="How I approach building a project"
                    className="mt-3.5 flex flex-wrap gap-1.5"
                  >
                    {CASE_STUDY_LENS.map((lens) => {
                      const isActive = lens.id === activeLensId;
                      return (
                        <button
                          key={lens.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveLensId(lens.id)}
                          className={`min-h-[36px] border px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                            isActive
                              ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                              : 'border-[#DED4C5] bg-[#FAF6F0] text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130]'
                          }`}
                        >
                          {lens.label}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    key={activeLens.id}
                    className="animate-panel-swap mt-4 border border-[#E4DACB] bg-[#FAF6F0]/90 p-5"
                  >
                    <p className="font-serif text-[20px] font-medium text-[#6E2130]">
                      {activeLens.label}
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#4B433E]">
                      {activeLens.prompt}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
