import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { Link } from 'react-router-dom';
import { ImageSlot } from '../../components/ImageSlot';
import { projects } from '../../data/projects';
import { destinationDomain, trackEvent } from '../../lib/analytics';
import { relativePosition } from './navigation';
import { useProjectIndex } from './useProjectIndex';

function ProjectPanel({
  index,
  progress,
  activeIndex,
  onDragClick,
}: {
  index: number;
  progress: MotionValue<number>;
  activeIndex: number;
  onDragClick: () => boolean;
}) {
  const project = projects[index];
  const x = useTransform(progress, (position) => {
    const offset = relativePosition(index, position, projects.length);
    const width = window.innerWidth;
    const spacing = width < 700 ? width * 0.48 : Math.min(width * 0.31, 420);
    return offset * spacing;
  });
  const y = useTransform(progress, (position) => {
    const distance = Math.abs(relativePosition(index, position, projects.length));
    const isMobile = window.innerWidth < 700;
    const popup = (isMobile ? 34 : 68) * Math.exp(-distance * 1.9);
    return distance * (isMobile ? 12 : 18) - popup;
  });
  const scale = useTransform(progress, (position) => {
    const distance = Math.abs(relativePosition(index, position, projects.length));
    return Math.max(0.46, 1 - distance * 0.135);
  });
  const opacity = useTransform(progress, (position) => {
    const distance = Math.abs(relativePosition(index, position, projects.length));
    return Math.max(0.3, 1 - distance * 0.19);
  });
  const zIndex = useTransform(progress, (position) => {
    const distance = Math.abs(relativePosition(index, position, projects.length));
    return 10 - Math.round(distance * 2);
  });
  const initialDistance = Math.abs(relativePosition(index, activeIndex, projects.length));

  return (
    <motion.div className={`project-panel${index === activeIndex ? ' is-active' : ''}`} style={{ x, y, scale, opacity, zIndex }}>
      <Link
        to={`/projects/${project.slug}`}
        className="project-panel-link"
        aria-label={`Open project ${project.title}`}
        onClick={(event) => {
          if (onDragClick()) event.preventDefault();
        }}
      >
        <ImageSlot src={project.cover} title={`${project.title} project preview`} index={index} className="home-preview" loading={initialDistance <= 1 ? 'eager' : 'lazy'} />
        <span className="panel-caption">
          <span className="panel-caption-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="panel-caption-title">{project.title}</span>
          <span className="panel-caption-arrow" aria-hidden="true">↗</span>
        </span>
      </Link>
    </motion.div>
  );
}

export function ProjectIndex() {
  const {
    activeIndex,
    progress,
    step,
    isInteracting,
    isBraking,
    isDragging,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    suppressDraggedClick,
  } = useProjectIndex(projects.length);
  const activeProject = projects[activeIndex];
  const reducedMotion = useReducedMotion();

  // Selecting a project in the index is this site's category/filter interaction.
  const trackedIndex = useRef(activeIndex);
  useEffect(() => {
    if (trackedIndex.current === activeIndex) return;
    trackedIndex.current = activeIndex;
    trackEvent('project_filter_selected', { filter_type: 'project_index', filter_value: projects[activeIndex].slug });
  }, [activeIndex]);

  return (
    <section
      className={`home-page${isInteracting ? ' is-moving' : ''}${isBraking ? ' is-braking' : ''}${isDragging ? ' is-dragging' : ''}`}
      data-project-status={activeProject.status.toLowerCase()}
      aria-label="Interactive circular project index"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <div className="home-intro">
        <p className="eyebrow">Selected projects <span>·</span> 2024–26</p>
        <p className="home-instruction">Scroll, swipe, or drag to move</p>
      </div>

      <div className="project-info-top" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={activeProject.slug}
            className="project-info-inner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.16 }}
          >
            <p className="eyebrow">{activeProject.client ?? 'Independent project'}</p>
            <h1>{activeProject.title}</h1>
            <div className="project-info-meta">
              {activeProject.status === 'Online' && activeProject.url && (
                <a href={activeProject.url} target="_blank" rel="noreferrer" onClick={() => trackEvent('external_link_clicked', { link_type: 'live_site', destination_domain: destinationDomain(activeProject.url), project_slug: activeProject.slug })}>{activeProject.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} <span aria-hidden="true">↗</span></a>
              )}
              <span className={`status-mark status-${activeProject.status.toLowerCase().replaceAll(' ', '-')}`}>
                <i aria-hidden="true" />{activeProject.status}
              </span>
            </div>
            <Link className="project-open-link" to={`/projects/${activeProject.slug}`}>
              Explore project <span aria-hidden="true">↗</span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="spatial-stage" role="group" aria-label="Project panels; select any panel to open its details">
        <div className="project-ring">
          {projects.map((project, index) => (
            <ProjectPanel
              key={project.slug}
              index={index}
              progress={progress}
              activeIndex={activeIndex}
              onDragClick={suppressDraggedClick}
            />
          ))}
        </div>
      </div>

      <div className="project-info-bottom" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={activeProject.slug}
            className="project-description-inner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.16 }}
          >
            <p className="eyebrow">Project note</p>
            <p>{activeProject.description}</p>
            {activeProject.period && <span className="home-period">{activeProject.period}</span>}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="index-controls" aria-label="Project navigation controls">
        <button type="button" className="index-arrow" aria-label="Previous project" onClick={() => step(-1)}>←</button>
        <span className="index-count" aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(projects.length).padStart(2, '0')}</span>
        <button type="button" className="index-arrow" aria-label="Next project" onClick={() => step(1)}>→</button>
      </div>


    </section>
  );
}
