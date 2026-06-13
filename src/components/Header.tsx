import { appLoginUrl } from '@/lib/site';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
        <a href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Sri Property Management Services logo" className="h-14 w-14 rounded-xl object-contain" />
          <div>
            <p className="text-base font-bold text-slate-950">Sri Property</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Management Services</p>
            <p className="text-[11px] font-bold text-gold-600">Manage • Maintain • Maximise • Matter</p>
          </div>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
          <a href="/" className="hover:text-brand-800">Home</a>
          <a href="/services" className="hover:text-brand-800">Services</a>
          <a href="/owners" className="hover:text-brand-800">Owners</a>
          <a href="/tenants" className="hover:text-brand-800">Tenants</a>
          <a href="/contact" className="hover:text-brand-800">Contact</a>
        </div>
        <a href={appLoginUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-900">
          Sri Property Management Services App
        </a>
      </nav>
    </header>
  );
}
