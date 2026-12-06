import { SecondaryNav } from './SecondaryNav';
import { MainNav } from './MainNav';

export const Navigation = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-b from-white via-white to-slate-50/95">
      <div className="container mx-auto px-4">
        <div className="my-2 overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_18px_40px_-24px_rgba(2,6,23,0.35)]">
          <SecondaryNav />
          <MainNav />
        </div>
      </div>
    </header>
  );
};
