import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { appLoginUrl, searchPropertiesUrl, services } from '@/lib/site';

const stats = [
  ['Digital-first', 'Modern property operations'],
  ['24/7', 'Online access for users'],
  ['INR', 'India-ready financial tracking'],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-slate-100">
        <div className="section grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">
              Sri Property Management Services
            </h1>
            <p className="mt-5 text-xl font-bold text-gold-600">
              Manage • Maintain • Maximise • Matter
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Your trusted partner for property owners, tenants and investment properties.
              We help manage rentals, leases, rent collection, inspections, maintenance and financial tracking through a modern digital platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={appLoginUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand-800 px-7 py-3 text-center text-sm font-bold text-white shadow-sm hover:bg-brand-900">
                Sri Property Management Services App
              </a>
              <a href={searchPropertiesUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-300 bg-white px-7 py-3 text-center text-sm font-bold text-slate-900 hover:border-brand-800 hover:text-brand-800">
                Search Properties
              </a>
            </div>
          </div>
          <div className="card bg-white/90 p-8 text-center">
            <img src="/logo.png" alt="Sri Property Management Services logo" className="mx-auto max-h-72 w-full object-contain" />
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map(([value, label]) => (
                <div key={value} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-2xl font-extrabold text-brand-800">{value}</p>
                  <p className="mt-1 text-sm text-slate-600">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-gold-600">Our Brand Promise</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-900 sm:text-5xl">
              Manage • Maintain • Maximise • Matter
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We manage your property, maintain its long-term value, maximise your returns,
              and remember that owners, tenants and communities always matter.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="card border-t-4 border-gold-500 bg-white">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-2xl">🏢</div>
              <h3 className="text-xl font-extrabold text-brand-900">Manage</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Professional day-to-day property management including leasing, tenant support,
                rent collection, inspections and owner reporting.
              </p>
            </div>

            <div className="card border-t-4 border-gold-500 bg-white">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-2xl">🛠️</div>
              <h3 className="text-xl font-extrabold text-brand-900">Maintain</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Protecting your investment through preventative maintenance, repair coordination,
                compliance checks and regular property care.
              </p>
            </div>

            <div className="card border-t-4 border-gold-500 bg-white">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-2xl">📈</div>
              <h3 className="text-xl font-extrabold text-brand-900">Maximise</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Helping owners improve rental income, reduce vacancy periods, control expenses
                and strengthen long-term investment performance.
              </p>
            </div>

            <div className="card border-t-4 border-gold-500 bg-white">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-2xl">❤️</div>
              <h3 className="text-xl font-extrabold text-brand-900">Matter</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Putting people first with transparent communication, responsive service and trusted
                relationships across owners, tenants and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-800">Our Services</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950">End-to-end rental property management</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div className="card" key={service}>
              <div className="mb-4 h-2 w-12 rounded-full bg-gold-500" />
              <p className="font-semibold text-slate-900">{service}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/services" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:border-brand-800 hover:text-brand-800">View Services</a>
          <a href="/owners" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:border-brand-800 hover:text-brand-800">For Owners</a>
          <a href="/tenants" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:border-brand-800 hover:text-brand-800">For Tenants</a>
          <a href="/contact" className="rounded-full bg-brand-800 px-6 py-3 text-sm font-bold text-white hover:bg-brand-900">Contact Us</a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
