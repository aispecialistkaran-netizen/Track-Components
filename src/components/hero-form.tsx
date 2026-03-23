"use client";

export function HeroForm() {
  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-white/90 uppercase tracking-widest drop-shadow-sm" htmlFor="first-name">First name</label>
          <input id="first-name" className="w-full rounded-lg border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2.5 text-sm text-white placeholder:text-neutral-300 outline-none focus:border-white/50 focus:bg-white/20 transition-all duration-300" placeholder="John" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-white/90 uppercase tracking-widest drop-shadow-sm" htmlFor="last-name">Last name</label>
          <input id="last-name" className="w-full rounded-lg border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2.5 text-sm text-white placeholder:text-neutral-300 outline-none focus:border-white/50 focus:bg-white/20 transition-all duration-300" placeholder="Doe" />
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-white/90 uppercase tracking-widest drop-shadow-sm" htmlFor="email">Work Email</label>
        <input id="email" type="email" className="w-full rounded-lg border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2.5 text-sm text-white placeholder:text-neutral-300 outline-none focus:border-white/50 focus:bg-white/20 transition-all duration-300" placeholder="john@company.com" />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-white/90 uppercase tracking-widest drop-shadow-sm" htmlFor="company">Company</label>
        <input id="company" className="w-full rounded-lg border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2.5 text-sm text-white placeholder:text-neutral-300 outline-none focus:border-white/50 focus:bg-white/20 transition-all duration-300" placeholder="Acme Corp" />
      </div>
      <button className="group relative overflow-hidden w-full mt-6 h-12 flex items-center justify-center rounded-lg bg-primary font-bold text-white shadow-[0_0_20px_rgba(234,88,12,0.3)] transition-all duration-500 hover:shadow-red-600/50 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary border border-primary/50">
        <span className="absolute left-0 top-0 bottom-0 w-0 bg-red-600 transition-all duration-500 ease-out group-hover:w-full"></span>
        <span className="relative z-10 text-[15px] tracking-wide">Request Consultation</span>
      </button>
      <p className="text-xs text-center text-white/60 mt-4 drop-shadow-sm">
        Your data is secure. We don't share email addresses.
      </p>
    </form>
  );
}
