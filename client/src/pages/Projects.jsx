import { useEffect } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ProjectCard } from '../components/ProjectCard';
import { MainLayout } from '../layouts/MainLayout';
import { ALL_PROJECTS } from '../services/catalog';

export function Projects() {
  useEffect(() => {
    document.title = 'Projects — MyPortfolio';
  }, []);

  return (
    <MainLayout>
      <section className="container-main section-page-py section-stack-xl">
        <header className="flex-col-sm" style={{ maxWidth: '672px' }}>
          <h1 className="text-headline-lg text-on-surface">Projects</h1>
          <p className="text-body-lg text-on-surface-variant text-pretty">
            Tech Roadmap is my live team project for students exploring technology careers. The movie recommendation system is a published Python project on GitHub.
          </p>
        </header>

        <div className="grid-2">
          {ALL_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} mode="projects" />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-bordered section-lowest">
        <div className="container-main section-py">
          <div className="cta-banner">
            <div className="flex-col-xs" style={{ maxWidth: '576px' }}>
              <h2 className="text-headline-lg text-on-surface">
                Need a Website Like This?
              </h2>
              <p className="text-body-md text-on-surface-variant text-pretty">
                Explore transparent web development and IT support packages ready for online booking.
              </p>
            </div>
            <Button to="/services" variant="primary" style={{ alignSelf: 'flex-start' }}>
              <span className="text-label-lg">View Services</span>
              <Icon name="arrow_forward" />
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
