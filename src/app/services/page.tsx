import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { appLoginUrl, services } from '@/lib/site';

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <section className="section">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-800">Services</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-extrabold text-slate-950 sm:text-5xl">Complete property management support</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          Sri Property Management Services supports the full rental lifecycle from property onboarding to tenant management, rent tracking, inspections and owner reporting.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div className="card" key={service}>
              <div className="mb-4 h-2 w-12 rounded-full bg-gold-500" />
              <h2 className="font-bold text-slate-950">{service}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">Managed through a digital-first process with clear records and easy access.</p>
            </div>
          ))}
        </div>
        <a href={appLoginUrl} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex rounded-full bg-brand-800 px-7 py-3 text-sm font-bold text-white hover:bg-brand-900">Sri Property Management Services App</a>
      </section>
      <Footer />
    </main>
  );
}
