import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AvailabilityBadge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { MainLayout } from '../layouts/MainLayout';
import { ASSETS } from '../services/catalog';

const SKILL_CARDS = [
  {
    icon: 'web',
    title: 'React, Next.js & TypeScript',
    description:
      'Responsive interfaces with React Hooks, Next.js routing and layouts, SSR, SSG, HTML5, CSS3, and Tailwind CSS.',
  },
  {
    icon: 'dns',
    title: 'Node.js & Express.js',
    description:
      'REST APIs with validation, authentication, authorization, role-based access control, and third-party API integration.',
  },
  {
    icon: 'database',
    title: 'Databases, AWS & AI',
    description:
      'MongoDB and Amazon DynamoDB, AWS Lambda, API Gateway, Amplify, S3, and CloudFront, plus OpenAI API chatbots and structured data extraction.',
  },
];

const STRENGTHS = [
  {
    title: 'Production Full-Stack Delivery',
    description:
      'At Divit Global Ventures I contribute to modules, REST APIs, dashboards, and admin authentication across React, Next.js, Node.js, MongoDB, and Amazon DynamoDB.',
  },
  {
    title: 'Cloud, AI, and Release Workflows',
    description:
      'Hands-on AWS serverless deployment, GitHub Actions CI/CD, Docker-based workflows, CloudWatch monitoring, and Vercel releases, using AI coding assistants to ship features carefully.',
  },
];

export function About() {
  useEffect(() => {
    document.title = 'About — MyPortfolio';
  }, []);

  return (
    <MainLayout>
      {/* Intro & Profile Section */}
      <section className="container-main section-page-py">
        <div className="grid-12-lg grid-12-lg--hero">
          <div className="col-lg-5">
            <div className="media-frame">
              <img
                src={ASSETS.aboutPortrait}
                alt="Nitesh Shukla, full stack developer, seated at a desk with a laptop"
                className="media-img-4-3"
              />
            </div>
          </div>

          <div className="col-lg-7 flex-col-lg">
            <AvailabilityBadge />

            <h1 className="text-headline-lg text-on-surface text-balance">
              Nitesh Shukla, Full Stack Developer
            </h1>

            <div className="flex-col-md max-w-prose">
              <p className="text-body-lg text-on-surface-variant text-pretty">
                I am a full stack developer with professional experience building and maintaining web applications across the frontend, backend, databases, AI integration, and AWS deployment. I am based in Sultanpur, Uttar Pradesh, and currently work full-time at Divit Global Ventures.
              </p>
              <p className="text-body-md text-on-surface-variant text-pretty">
                I use React.js, Next.js, and TypeScript on the frontend, and Node.js with Express.js on the backend, with MongoDB and Amazon DynamoDB in production. I am pursuing an MCA (July 2025 – July 2027) at Dr. A.P.J. Abdul Kalam Technical University, Lucknow, after a BCA (August 2022 – July 2025) from City College of Management, Lucknow. My training includes full stack web development with Coder Army and Python with NumPy, Pandas, and Matplotlib at Shri Balaji Infotech Center.
              </p>
            </div>

            <div className="flex-wrap-md pt-sm">
              <Button to="/services" variant="primary">
                <span className="text-label-lg">Explore Services</span>
              </Button>
              <Button to="/projects" variant="secondary">
                <span className="text-label-lg">View Projects</span>
              </Button>
              <Link
                to="/contact"
                className="text-label-lg inline-link"
                style={{ padding: '12px var(--gutter-md)' }}
              >
                <span>Contact Me</span>
                <Icon name="arrow_forward" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="section-bordered section-lowest">
        <div className="container-main section-py section-stack-xl">
          <div className="flex-col-xs">
            <h2 className="text-headline-lg text-on-surface">Technical Skills</h2>
            <p className="text-body-md text-on-surface-variant max-w-prose">
              Technologies I use in professional application work, from interface code through APIs, data, cloud, and AI features.
            </p>
          </div>

          <div className="grid-skills">
            {SKILL_CARDS.map((card) => (
              <Card
                key={card.title}
                padding="xl"
                className="flex-col-sm"
                style={{ height: '100%' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gutter-sm)' }}>
                  <Icon name={card.icon} size="lg" className="text-primary" />
                  <h3 className="text-title-md text-on-surface">{card.title}</h3>
                </div>
                <p className="text-body-md text-on-surface-variant">{card.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Strengths */}
      <section className="section-bordered">
        <div className="container-main section-py section-stack-xl">
          <h2 className="text-headline-lg text-on-surface">Professional Strengths</h2>
          <div className="grid-2">
            {STRENGTHS.map((item) => (
              <div
                key={item.title}
                className="card card--pad-xl flex-col-sm"
                style={{ height: '100%' }}
              >
                <h3 className="text-title-lg text-on-surface">{item.title}</h3>
                <p className="text-body-md text-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
