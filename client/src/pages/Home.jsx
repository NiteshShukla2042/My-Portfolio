import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AvailabilityBadge } from '../components/Badge';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ProjectCard } from '../components/ProjectCard';
import { ServiceCard } from '../components/ServiceCard';
import { MainLayout } from '../layouts/MainLayout';
import {
  ASSETS,
  HOME_PROJECTS,
  SERVICES_CATALOG,
  TECH_STACK,
} from '../services/catalog';

export function Home() {
  useEffect(() => {
    document.title = 'MyPortfolio — Freelance Web Developer & IT Services';
  }, []);

  return (
    <MainLayout footerVariant="home">
      {/* Hero Section */}
      <section className="container-main section-hero-py">
        <div className="grid-12-lg grid-12-lg--center grid-12-lg--hero">
          <div className="col-lg-7 flex-col-lg" style={{ alignItems: 'flex-start' }}>
            <AvailabilityBadge />

            <h1 className="text-display-lg text-on-surface text-balance">
              Building Digital Experiences That Make an Impact.
            </h1>

            <p className="text-body-lg text-on-surface-variant max-w-prose text-pretty">
              I am Nitesh Shukla, a full stack developer based in Sultanpur, Uttar Pradesh. I build and maintain web applications with React.js, Next.js, TypeScript, Node.js, and Express.js, using MongoDB, Amazon DynamoDB, and AWS.
            </p>

            <div className="flex-wrap-md pt-sm">
              <Button to="/projects" variant="primary">
                <span className="text-label-lg">Explore My Work</span>
                <Icon name="arrow_forward" />
              </Button>

              <Button to="/services" variant="secondary">
                <span className="text-label-lg">Book a Service</span>
              </Button>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="media-frame">
              <img
                src={ASSETS.homeHero}
                alt="Nitesh Shukla working at a desk on a laptop"
                className="media-img-4-3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Short Introduction Section */}
      <section className="section-bordered section-lowest">
        <div className="container-main section-py">
          <div className="grid-12-md">
            <div className="col-md-4">
              <h2 className="text-headline-md text-on-surface">
                Engineering with Clarity
              </h2>
            </div>
            <div className="col-md-8 flex-col-md">
              <p className="text-body-lg text-on-surface-variant text-pretty">
                I work full-time as a Full Stack Developer at Divit Global Ventures. My work covers responsive interfaces, REST APIs, authentication, OpenAI API features, and deployment with GitHub Actions, Docker, and Vercel. I am pursuing an MCA at Dr. A.P.J. Abdul Kalam Technical University after a BCA from City College of Management, Lucknow.
              </p>
              <div>
                <Link to="/about" className="text-label-lg inline-link">
                  <span>Read more about my background</span>
                  <Icon name="arrow_forward" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="section-bordered">
        <div className="container-main section-py section-stack-xl">
          <div className="section-header-row">
            <div className="flex-col-xs">
              <h2 className="text-headline-lg text-on-surface">Featured Services</h2>
              <p className="text-body-md text-on-surface-variant max-w-prose">
                Transparent, scoped offerings you can book online with clear deliverables.
              </p>
            </div>
            <Link to="/services" className="text-label-lg inline-link">
              <span>View all services</span>
              <Icon name="arrow_forward" />
            </Link>
          </div>

          <div className="grid-2">
            {SERVICES_CATALOG.map((service) => (
              <ServiceCard key={service.id} service={service} mode="home" />
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects Preview */}
      <section id="selected-projects" className="section-bordered section-lowest">
        <div className="container-main section-py section-stack-xl">
          <div className="section-header-row">
            <div className="flex-col-xs">
              <h2 className="text-headline-lg text-on-surface">Selected Projects</h2>
              <p className="text-body-md text-on-surface-variant max-w-prose">
                Published work, including Tech Roadmap, a live career-learning platform deployed on Vercel.
              </p>
            </div>
            <Link to="/projects" className="text-label-lg inline-link">
              <span>View all projects</span>
              <Icon name="arrow_forward" />
            </Link>
          </div>

          <div className="grid-2">
            {HOME_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} mode="home" />
            ))}
          </div>
        </div>
      </section>

      {/* Technologies and Skills Section */}
      <section className="section-bordered">
        <div className="container-main section-py section-stack-xl">
          <div className="flex-col-xs">
            <h2 className="text-headline-lg text-on-surface">
              Technologies &amp; Skills
            </h2>
            <p className="text-body-md text-on-surface-variant max-w-prose">
              Primary stack from professional web application work: React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB.
            </p>
          </div>

          <div className="grid-tech">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.label}
                className="card card--pad-lg flex-col-sm"
                style={{ height: '100%', justifyContent: 'space-between' }}
              >
                <Icon name={tech.icon} size="lg" className="text-primary" />
                <span className="text-title-md text-on-surface">{tech.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Contact CTA */}
      <section className="section-bordered section-lowest">
        <div className="container-main section-py">
          <div className="cta-banner">
            <div className="flex-col-sm" style={{ maxWidth: '576px' }}>
              <h2 className="text-headline-lg text-on-surface text-balance">
                Ready to start your next project?
              </h2>
              <p className="text-body-md text-on-surface-variant text-pretty">
                Book a web development package directly online or send a message to discuss custom requirements and IT support.
              </p>
            </div>
            <div className="flex-wrap-md">
              <Button to="/booking" variant="primary">
                <span className="text-label-lg">Book a Service</span>
              </Button>
              <Button to="/contact" variant="secondary-surface">
                <span className="text-label-lg">Get in Touch</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
