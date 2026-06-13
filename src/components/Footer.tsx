import { appLoginUrl } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 text-sm text-slate-600 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Sri Property Management Services logo" className="h-12 w-12 rounded-lg object-contain" />
          <div>
            <p>© {new Date().getFullYear()} Sri Property Management Services. All rights reserved.</p>
            <p className="mt-1 font-semibold text-gold-600">Manage • Maintain • Maximise • Matter</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-5">
          <a href="/services" className="hover:text-brand-800">Services</a>
          <a href="/owners" className="hover:text-brand-800">Owners</a>
          <a href="/tenants" className="hover:text-brand-800">Tenants</a>
          <a href="/contact" className="hover:text-brand-800">Contact</a>
          <a href={appLoginUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-800">Sri Property Management Services App</a>
        </div>
      </div>
    </footer>
  );
}
