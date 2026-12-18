import { useEffect } from 'react';
import { ServiceCard } from '../components/ServiceCard';
import { MainLayout } from '../layouts/MainLayout';
import { SERVICES_CATALOG } from '../services/catalog';

export function Services() {
  useEffect(() => {
    document.title = 'Services — MyPortfolio';
  }, []);

  return (
    <MainLayout>
      <section className="container-main section-page-py section-stack-xl">
        <header className="flex-col-sm" style={{ maxWidth: '672px' }}>
          <h1 className="text-headline-lg text-on-surface">
            Paid Services &amp; Packages
          </h1>
          <p className="text-body-lg text-on-surface-variant text-pretty">
            Select a service package below to book a date and proceed to online payment. Sample pricing is shown in INR and can be adjusted per project scope.
          </p>
        </header>

        <div className="grid-2 grid-2--xl">
          {SERVICES_CATALOG.map((service) => (
            <ServiceCard key={service.id} service={service} mode="services" />
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
