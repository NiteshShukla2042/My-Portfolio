import { TechBadge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';
import { Icon } from './Icon';

export function ProjectCard({ project, mode = 'projects' }) {
  const isHome = mode === 'home';

  return (
    <Card interactive padding="lg" className="flex-col-lg">
      <div className="flex-col-md">
        <div className="media-frame media-frame--sm">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="media-img-16-9"
          />
        </div>

        <header className="flex-col-xs">
          <h3 className="text-title-lg text-on-surface">{project.title}</h3>
          <p className="text-body-md text-on-surface-variant text-pretty">
            {project.description}
          </p>
        </header>

        <div className="flex-wrap-sm">
          {project.tags.map((tag) => (
            <TechBadge key={tag} label={tag} />
          ))}
        </div>
      </div>

      <footer className="flex-wrap-md pt-md border-t-subtle">
        {isHome ? (
          <>
            <Button to="/projects" variant="primary" size="compact">
              <span className="text-label-lg">View Project</span>
            </Button>
            <Button
              href={project.githubHref}
              external
              variant="secondary-compact"
              size="compact"
            >
              <Icon name="code" />
              <span className="text-label-lg">GitHub</span>
            </Button>
          </>
        ) : (
          <>
            {project.demoUrl ? (
              <Button
                href={project.demoUrl}
                external
                variant="primary"
                size="compact"
              >
                <span className="text-label-lg">View Project</span>
                <Icon name="open_in_new" />
              </Button>
            ) : null}
            <Button
              href={project.githubUrl}
              external
              variant="secondary-compact"
              size="compact"
            >
              <Icon name="code" />
              <span className="text-label-lg">GitHub</span>
            </Button>
          </>
        )}
      </footer>
    </Card>
  );
}
