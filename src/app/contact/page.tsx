import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { appLoginUrl, contactEmail, contactPhone } from '@/lib/site';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <section className="bg-brand-900">
        <div className="section text-white">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-100">Contact</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">Ready to manage properties digitally?</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-brand-50">
            Contact Sri Property Management Services or open the application to get started.
          </p>
          <div className="mt-8 flex flex-col gap-4 text-brand-50 sm:flex-row sm:items-center">
            <a href={`mailto:${contactEmail}`} className="rounded-full bg-white px-6 py-3 text-center text-sm font-bold text-brand-900 hover:bg-brand-50">{contactEmail}</a>
            <a href={`tel:${contactPhone.replace(/\s/g, '')}`} className="rounded-full border border-brand-200 px-6 py-3 text-center text-sm font-bold text-white hover:bg-brand-800">{contactPhone}</a>
            <a href={appLoginUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-brand-200 px-6 py-3 text-center text-sm font-bold text-white hover:bg-brand-800">Sri Property Management Services App</a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
