import { useEffect, useState, FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';
import { PROGRAMS } from '../data/pietData';
import { SMOOTH_EASE } from './MotionPrimitives';

interface ApplyModalProps {
  isOpen: boolean;
  initialProgram?: string;
  onClose: () => void;
}

export function ApplyModal({ isOpen, initialProgram, onClose }: ApplyModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState(initialProgram || PROGRAMS[0].title);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (initialProgram) setProgram(initialProgram);
  }, [initialProgram]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError(null);
    setReferenceId(`PIET-APP-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  const resetAndClose = () => {
    setReferenceId(null);
    setError(null);
    setName('');
    setEmail('');
    setPhone('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="apply-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          onClick={resetAndClose}
        >
          <motion.div
            key="apply-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.3, ease: SMOOTH_EASE }}
            data-lenis-prevent
            className="w-full max-w-lg bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs font-mono font-semibold text-[#1D63ED] dark:text-[#60A5FA]">
                  Admissions 2026–27 · PIET Jaipur
                </p>
                <h2
                  id="apply-modal-title"
                  className="mt-1 text-2xl font-extrabold text-[#0F1E36] dark:text-white"
                >
                  Start Your B.Tech Application
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close admissions dialog"
                className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 active:scale-95 transition-transform cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {referenceId ? (
              <div className="pt-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-sm font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Application Request Received</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Thank you, <strong>{name}</strong>. Your 2026–27 inquiry for{' '}
                  <strong>{program}</strong> has been logged under reference{' '}
                  <span className="font-mono font-bold text-[#1D63ED] dark:text-[#60A5FA]">
                    {referenceId}
                  </span>
                  . You may also reach PIET Admissions directly at{' '}
                  <span className="font-mono">+91-9928666222</span>.
                </p>
                <div className="pt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Applicant full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white focus:border-[#1D63ED] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white focus:border-[#1D63ED] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98290 00000"
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white focus:border-[#1D63ED] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-program"
                    className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1"
                  >
                    B.Tech Program
                  </label>
                  <select
                    id="modal-program"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white focus:border-[#1D63ED] transition-colors"
                  >
                    {PROGRAMS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F1E36] dark:hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl shadow-md shadow-[#1D63ED]/25 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Application Inquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
