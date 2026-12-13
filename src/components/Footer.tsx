import { GraduationCap, RotateCcw } from 'lucide-react';
import { smoothScrollTo } from '../utils/smoothScroll';

interface FooterProps {
  onOpenApply: () => void;
  onReplaySplash: () => void;
}

export function Footer({ onOpenApply, onReplaySplash }: FooterProps) {
  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    smoothScrollTo(hash, -104);
  };

  return (
    <footer className="bg-[#091830] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1D63ED] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-white leading-tight">
                  Poornima Institute of Engineering &amp; Technology
                </p>
                <p className="text-[11px] font-semibold tracking-widest uppercase text-[#60A5FA]">
                  PIET Jaipur · Est. 2007
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Under Shanti Education Society (Poornima Foundation). UGC Autonomous Institution ·
              NAAC Grade &lsquo;A&rsquo; Accredited · NBA Accredited Programs · AICTE Approved ·
              Affiliated to Rajasthan Technical University, Kota.
            </p>
            <p className="text-xs text-slate-400">
              ISI-2, RIICO Institutional Area, Sitapura, Jaipur – 302022, Rajasthan, India
            </p>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">Institute</p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleJump(e, '#about')}
                  className="hover:text-white transition-colors duration-200"
                >
                  About PIET
                </a>
              </li>
              <li>
                <a
                  href="#programs"
                  onClick={(e) => handleJump(e, '#programs')}
                  className="hover:text-white transition-colors duration-200"
                >
                  B.Tech Programmes
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleJump(e, '#departments')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Departments
                </a>
              </li>
              <li>
                <a
                  href="#campus"
                  onClick={(e) => handleJump(e, '#campus')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Campus Life
                </a>
              </li>
              <li>
                <a
                  href="#placements"
                  onClick={(e) => handleJump(e, '#placements')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Placements
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">Ecosystem</p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="#campus"
                  onClick={(e) => handleJump(e, '#campus')}
                  className="hover:text-white transition-colors duration-200"
                >
                  AICTE IDEA Lab
                </a>
              </li>
              <li>
                <a
                  href="#campus"
                  onClick={(e) => handleJump(e, '#campus')}
                  className="hover:text-white transition-colors duration-200"
                >
                  PBIC Incubation
                </a>
              </li>
              <li>
                <a
                  href="#updates"
                  onClick={(e) => handleJump(e, '#updates')}
                  className="hover:text-white transition-colors duration-200"
                >
                  ICRACS &amp; ICIMMI
                </a>
              </li>
              <li>
                <a
                  href="#updates"
                  onClick={(e) => handleJump(e, '#updates')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Notices &amp; Events
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="hover:text-white transition-colors duration-200 cursor-pointer text-left"
                >
                  Apply 2026–27
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <p className="font-bold uppercase tracking-wider text-white mb-3">
              Admissions &amp; Helplines
            </p>
            <p className="font-mono text-slate-200 tabular-nums">
              +91-9928666222 / +91-9928555222
            </p>
            <p className="font-mono text-slate-400 tabular-nums">
              +91-9001893262 / +91-8875666645
            </p>
            <p className="pt-1">
              <a
                href="mailto:admission@poornima.org"
                className="text-[#60A5FA] hover:text-white transition-colors duration-200"
              >
                admission@poornima.org
              </a>
            </p>
            <p>
              <a
                href="mailto:pietjaipur@rtu.ac.in"
                className="text-slate-400 hover:text-white transition-colors duration-200"
              >
                pietjaipur@rtu.ac.in
              </a>
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Poornima Institute of Engineering &amp; Technology
            (PIET), Jaipur · poornimainstitute.edu.in
          </p>
          <button
            type="button"
            onClick={onReplaySplash}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Intro Splash</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
