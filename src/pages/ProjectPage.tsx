import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ImageSlot } from '../components/ImageSlot';
import { PageMeta } from '../components/PageMeta';
import { findProject, projects } from '../data/projects';
import { ImageViewer } from '../features/gallery/ImageViewer';
import { destinationDomain, trackEvent } from '../lib/analytics';
import { absoluteUrl, DEFAULT_OG_IMAGE, PERSON } from '../lib/site';
import { NotFoundPage } from './NotFoundPage';

export function ProjectPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    trackEvent('project_viewed', {
      project_slug: project.slug,
      project_title: project.title,
      category: project.status,
    });
  }, [project]);

  if (!project) return <NotFoundPage />;

  const otherProjects = projects.filter((item) => item.slug !== project.slug);
  const activeImage = project.gallery[activeGalleryIndex];
  const projectJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.description,
      url: absoluteUrl(`/projects/${project.slug}`),
      image: absoluteUrl(project.cover ?? DEFAULT_OG_IMAGE),
      inLanguage: 'en',
      keywords: project.technologies.join(', '),
      author: { '@type': 'Person', name: PERSON.name, url: absoluteUrl('/') },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: project.title, item: absoluteUrl(`/projects/${project.slug}`) },
      ],
    },
  ];
  const openImage = useCallback((index: number, element: HTMLElement) => {
    returnFocusRef.current = element;
    setSelectedImage(index);
    trackEvent('gallery_image_opened', { project_slug: project.slug, image_index: index });
  }, [project.slug]);
  const closeViewer = useCallback(() => {
    setSelectedImage(null);
    window.requestAnimationFrame(() => returnFocusRef.current?.focus());
  }, []);

  return (
    <motion.main
      className="project-detail page-content"
      data-project-status={project.status.toLowerCase()}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: reducedMotion ? 0 : 0.35 }}
    >
      <PageMeta
        title={`${project.title} — Fariski`}
        description={project.description}
        path={`/projects/${project.slug}`}
        image={project.cover}
        imageAlt={`${project.title} project preview`}
        type="article"
        jsonLd={projectJsonLd}
      />

      <div className="detail-topline">
        <Link className="back-link" to="/">← <span>Back to index</span></Link>
        <span className="eyebrow">PROJECT / {String(projects.findIndex((item) => item.slug === project.slug) + 1).padStart(2, '0')}</span>
      </div>

      <header className="project-detail-header">
        <p className="eyebrow">{project.client ?? 'Independent project'} <span>·</span> {project.status}</p>
        <h1>{project.title}</h1>
        <div className="detail-intro-row">
          <p className="detail-lede">{project.description}</p>
          <div className="detail-outbound">
            {project.status === 'Online' && project.url ? (
              <a className="text-link" href={project.url} target="_blank" rel="noreferrer" onClick={() => trackEvent('external_link_clicked', { link_type: 'live_site', destination_domain: destinationDomain(project.url), project_slug: project.slug })}>Open live site <span aria-hidden="true">↗</span></a>
            ) : (
              <a className="text-link" href="#gallery">Read project notes <span aria-hidden="true">↓</span></a>
            )}
          </div>
        </div>
      </header>

      <section className="gallery-section" id="gallery" aria-labelledby="gallery-heading">
        <div className="section-heading gallery-heading">
          <div><p className="eyebrow">Project gallery</p><h2 id="gallery-heading">Screens from the workflow</h2></div>
          <span className="gallery-count">{String(activeGalleryIndex + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}</span>
        </div>
        <div className="gallery-feature">
          <button
            type="button"
            className="gallery-active-trigger"
            onClick={(event) => openImage(activeGalleryIndex, event.currentTarget)}
            aria-label={`Expand ${activeImage.title}`}
          >
            <ImageSlot image={activeImage} title={`${project.title}: ${activeImage.title}`} index={activeGalleryIndex} className="gallery-active-image" loading="eager" />
            <span className="gallery-expand-mark" aria-hidden="true">↗</span>
          </button>
          <div className="gallery-active-copy" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeImage.title}
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: reducedMotion ? 0 : 0.2 }}
              >
                <p className="eyebrow">Screen {String(activeGalleryIndex + 1).padStart(2, '0')}</p>
                <h3>{activeImage.title}</h3>
                <p className="gallery-description">{activeImage.description}</p>
                <button className="text-link gallery-expand-link" type="button" onClick={(event) => openImage(activeGalleryIndex, event.currentTarget)}>
                  Expand image <span aria-hidden="true">↗</span>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className={`gallery-thumbnails-wrap${project.gallery.length > 4 ? ' has-overflow' : ''}`}>
          <div className="gallery-thumbnails" role="group" aria-label="Choose a project screen">
            {project.gallery.map((image, index) => (
              <button
                className={`gallery-thumbnail${activeGalleryIndex === index ? ' is-active' : ''}`}
                type="button"
                key={`${project.slug}-${image.title}`}
                onClick={() => setActiveGalleryIndex(index)}
                aria-label={`Show ${image.title}`}
                aria-pressed={activeGalleryIndex === index}
              >
                <ImageSlot image={image} title={`${project.title}: ${image.title}`} index={index} className="gallery-thumbnail-image" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-overview" aria-labelledby="overview-heading">
        <div className="section-heading"><p className="eyebrow">Project overview</p><h2 id="overview-heading">My contribution</h2></div>
        <div className="overview-content">
          <p className="contribution">{project.role}</p>
          <dl className="project-facts">
            {project.period && <div><dt>Period</dt><dd>{project.period}</dd></div>}
            {project.client && <div><dt>Client</dt><dd>{project.client}</dd></div>}
            <div><dt>Status</dt><dd><span className={`status-mark status-${project.status.toLowerCase()}`}><i aria-hidden="true" />{project.status}</span></dd></div>
            {project.status === 'Online' && project.url && <div><dt>Live site</dt><dd><a href={project.url} target="_blank" rel="noreferrer" onClick={() => trackEvent('external_link_clicked', { link_type: 'live_site', destination_domain: destinationDomain(project.url), project_slug: project.slug })}>{project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗</a></dd></div>}
          </dl>
        </div>
      </section>

      <section className="detail-section" aria-labelledby="features-heading">
        <div className="section-heading"><p className="eyebrow">What it does</p><h2 id="features-heading">The working parts</h2></div>
        <ul className="feature-list">
          {project.features.map((feature, index) => (
            <li key={feature}><span>{String(index + 1).padStart(2, '0')}</span><p>{feature}</p></li>
          ))}
        </ul>
      </section>

      <section className="detail-section tech-section" aria-labelledby="stack-heading">
        <div className="section-heading"><p className="eyebrow">Implementation</p><h2 id="stack-heading">Technology</h2></div>
        <ul className="technology-list" aria-label="Technologies used">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </section>

      <section className="more-projects" aria-labelledby="more-projects-heading">
        <div className="more-projects-heading"><p className="eyebrow">KEEP EXPLORING</p><h2 id="more-projects-heading">More projects</h2></div>
        <div className="more-projects-list">
          {otherProjects.map((other, index) => (
            <Link to={`/projects/${other.slug}`} className="more-project-item" key={other.slug}>
              <ImageSlot src={other.cover} title={`${other.title} preview`} index={index} className="more-project-thumb" />
              <span className="more-project-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="more-project-title">{other.title}</span>
              <span className={`more-project-status status-${other.status.toLowerCase()}`}>{other.status}</span>
              <span className="more-project-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="detail-footer"><Link to="/">Return to project index <span aria-hidden="true">↗</span></Link><Link to="/about">About Fariski <span aria-hidden="true">↗</span></Link></footer>

      <ImageViewer
        images={project.gallery}
        selectedIndex={selectedImage}
        onClose={closeViewer}
        onIndexChange={(index) => {
          setSelectedImage(index);
          setActiveGalleryIndex(index);
        }}
      />
    </motion.main>
  );
}
