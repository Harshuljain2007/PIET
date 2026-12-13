import { useState, FormEvent } from 'react';
import { CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { PROGRAMS } from '../data/pietData';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  program: string;
  pathway: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function AdmissionsSection() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    program: PROGRAMS[0].title,
    pathway: 'REAP State Counselling',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the applicant’s full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `PIET-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(refId);
  };

  return (
    <section
      id="admissions"
      className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B1526] border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 Columns: Official Sitapura Contact Coordinates */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1D63ED] dark:text-[#60A5FA] mb-3">
                Admissions &amp; Campus Desk
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1E36] dark:text-white tracking-tight">
                Visit PIET Sitapura, Jaipur
              </h2>
              <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Admissions to PIET&rsquo;s undergraduate engineering programs follow Rajasthan
                Engineering Admission Process (REAP), JEE Main merit, and institutional seat
                guidelines under RTU &amp; AICTE norms.
              </p>
            </div>

            <div className="space-y-4 pt-5 border-t border-slate-200 dark:border-slate-800 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-[#0F1E36] dark:text-white">Campus Address</p>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    Poornima Institute of Engineering &amp; Technology (PIET)
                    <br />
                    ISI-2, RIICO Institutional Area, Sitapura,
                    <br />
                    Jaipur – 302022, Rajasthan, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-[#0F1E36] dark:text-white">
                    Admission &amp; Campus Helplines
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 font-mono text-xs sm:text-sm tabular-nums mt-0.5">
                    Admissions: +91-9928666222 / +91-9928555222
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 font-mono text-xs sm:text-sm tabular-nums mt-0.5">
                    Campus Office: +91-9001893262 / +91-8875666645
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-[#0F1E36] dark:text-white">Official Email</p>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                    <a
                      href="mailto:admission@poornima.org"
                      className="text-[#1D63ED] dark:text-[#60A5FA] hover:underline"
                    >
                      admission@poornima.org
                    </a>
                    <span className="mx-2 text-slate-300 dark:text-slate-600">·</span>
                    <a
                      href="mailto:pietjaipur@rtu.ac.in"
                      className="text-[#1D63ED] dark:text-[#60A5FA] hover:underline"
                    >
                      pietjaipur@rtu.ac.in
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Validated Admission Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#0F1E36] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-lg shadow-slate-900/5">
            {submittedRef ? (
              <div className="py-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-sm font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Admission Inquiry Recorded</span>
                </div>
                <h3 className="text-2xl font-extrabold text-[#0F1E36] dark:text-white">
                  Thank you, {form.fullName}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  Your inquiry for <strong>{form.program}</strong> via{' '}
                  <strong>{form.pathway}</strong> has been registered with Reference ID{' '}
                  <span className="font-mono font-bold text-[#1D63ED] dark:text-[#60A5FA]">
                    {submittedRef}
                  </span>
                  . Our Sitapura admissions desk will contact you on{' '}
                  <span className="font-mono">{form.phone}</span>.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        program: PROGRAMS[0].title,
                        pathway: 'REAP State Counselling',
                      });
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-[#1D63ED] dark:text-[#60A5FA] bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded-xl transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F1E36] dark:text-white">
                    Request Admissions Counselling &amp; Prospectus
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Receive REAP schedule updates, scholarship eligibility, and Sitapura campus
                    tour slots.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="admissions-name"
                      className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                    >
                      Applicant Full Name
                    </label>
                    <input
                      id="admissions-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g., Aarav Sharma"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white placeholder:text-slate-400 focus:border-[#1D63ED]"
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="admissions-phone"
                      className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="admissions-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 98290 00000"
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white placeholder:text-slate-400 focus:border-[#1D63ED]"
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admissions-email"
                    className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="admissions-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="applicant@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white placeholder:text-slate-400 focus:border-[#1D63ED]"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="admissions-program"
                      className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                    >
                      Preferred B.Tech Program
                    </label>
                    <select
                      id="admissions-program"
                      value={form.program}
                      onChange={(e) => setForm((prev) => ({ ...prev, program: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white focus:border-[#1D63ED]"
                    >
                      {PROGRAMS.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admissions-pathway"
                      className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                    >
                      Admission Route
                    </label>
                    <select
                      id="admissions-pathway"
                      value={form.pathway}
                      onChange={(e) => setForm((prev) => ({ ...prev, pathway: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#081224] border border-slate-200 dark:border-slate-700 rounded-xl text-[#0F1E36] dark:text-white focus:border-[#1D63ED]"
                    >
                      <option value="REAP State Counselling">REAP State Counselling</option>
                      <option value="JEE Main Merit">JEE Main Merit</option>
                      <option value="Direct / Management Quota">Direct / Management Quota</option>
                      <option value="Lateral Entry (Diploma)">Lateral Entry (Diploma)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Counselling desk operates Monday–Saturday, 9:00 AM – 5:00 PM IST.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl shadow-md shadow-[#1D63ED]/25 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Admission Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
