import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { appBaseUrl, searchPropertiesUrl } from '@/lib/site';

const benefits = ['Search available rental properties', 'Submit tenant applications online', 'Access lease and rent payment history', 'View digital receipts and ledger details', 'Track important tenant updates', 'Secure tenant self-service login'];

export default function TenantsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <section className="section grid items-center gap-10 lg:grid-cols-2">
        <div className="card order-2 lg:order-1">
          <ul className="space-y-4 text-slate-700">
            {benefits.map((benefit) => <li key={benefit}>✓ {benefit}</li>)}
          </ul>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-800">For Tenants</p>
          <h1 className="mt-3 text-4xl font-extrabold text-slate-950 sm:text-5xl">Simple tenant self-service</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Tenants can search available properties, register, submit applications and access important lease and payment information online.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={searchPropertiesUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand-800 px-7 py-3 text-sm font-bold text-white hover:bg-brand-900">Search Properties</a>
            <a href={`${appBaseUrl}/register`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-bold text-slate-900 hover:border-brand-800 hover:text-brand-800">Register</a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
