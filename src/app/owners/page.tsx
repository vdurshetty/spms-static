import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { appLoginUrl } from '@/lib/site';

const benefits = ['Property and unit portfolio visibility', 'Lease and tenant status tracking', 'Rent collection and deposit visibility', 'Owner disbursement records', 'Inspection and maintenance updates', 'Secure owner self-service access'];

export default function OwnersPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <section className="section grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-800">For Owners</p>
          <h1 className="mt-3 text-4xl font-extrabold text-slate-950 sm:text-5xl">Better visibility for property owners</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Owners can view property details, tenant status, lease information, rent collections and owner disbursement records through the secure application.
          </p>
          <a href={appLoginUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-brand-800 px-7 py-3 text-sm font-bold text-white hover:bg-brand-900">Owner Login</a>
        </div>
        <div className="card">
          <ul className="space-y-4 text-slate-700">
            {benefits.map((benefit) => <li key={benefit}>✓ {benefit}</li>)}
          </ul>
        </div>
      </section>
      <Footer />
    </main>
  );
}
