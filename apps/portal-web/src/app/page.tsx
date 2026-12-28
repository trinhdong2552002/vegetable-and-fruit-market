import { PortalHero } from '../presentation/components/PortalHero';

export default function Index() {
  return (
    <main style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem' }}>
      <PortalHero />
      <section style={{ marginTop: '1.5rem' }}>
        <p>Browse fresh vegetables and fruits.</p>
      </section>
    </main>
  );
}
