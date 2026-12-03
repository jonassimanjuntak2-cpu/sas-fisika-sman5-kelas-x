import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Volume2 } from 'lucide-react';
import { StudentProfile } from '../types/quiz';

interface LoginViewProps {
  onStart: (profile: StudentProfile) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onStart }) => {
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedClass = className.trim();

    if (!trimmedName || !trimmedClass) {
      setErrorMsg('Nama lengkap siswa dan kelas wajib diisi sebelum memulai latihan.');
      return;
    }

    setErrorMsg('');
    onStart({ fullName: trimmedName, className: trimmedClass });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Clean Tosca Header */}
      <header className="bg-teal-700 text-white border-b border-teal-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-bold tracking-tight whitespace-nowrap truncate">
              SMA NEGERI 5 BATAM
            </p>
          </div>
          <p className="text-xs sm:text-sm font-medium text-teal-100 whitespace-nowrap shrink-0">
            Evaluasi Fisika Kelas X
          </p>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Academic Title & Brief */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-bold tracking-wider uppercase text-teal-700">
                Platform Asesmen Mandiri · Kurikulum SMA
              </p>
              <h1 className="fluid-title font-bold text-slate-900 text-balance leading-snug">
                LATIHAN SUMATIF AKHIR SEMESTER
                <span className="block text-teal-700 mt-1">
                  FISIKA KELAS X
                </span>
                <span className="block text-slate-800 mt-0.5">
                  SMA NEGERI 5 BATAM
                </span>
              </h1>
              <p className="fluid-subtitle text-slate-600 max-w-xl pt-1">
                &ldquo;Berpikir Ilmiah, Bernalar Kritis, dan Memecahkan Masalah Fisika.&rdquo;
              </p>
            </div>

            <div className="border-t border-slate-200 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="rounded-xl bg-white border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-teal-700 font-semibold mb-1">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>40 Soal Terstruktur</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Disusun presisi mengikuti 40 indikator kisi-kisi Besaran, Pengukuran, Angka Penting, dan Kinematika.
                </p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-teal-700 font-semibold mb-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Pembahasan Buku Teks</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tersedia setelah pengumpulan jawaban lengkap dengan konsep, rumus, langkah matematis, dan analisis opsi.
                </p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-teal-700 font-semibold mb-1">
                  <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Bimbingan Mr Jo</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Asisten narator suara berbahasa Indonesia untuk membantu membacakan soal dan pembahasan.
                </p>
              </div>
            </div>
          </div>

          {/* Login Form Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-7">
              <h2 className="text-lg font-bold text-slate-900">
                Identitas Peserta Didik
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Lengkapi nama dan kelas Anda. Progres pengerjaan tersimpan otomatis di perangkat ini.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="student-fullname"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Nama Lengkap Siswa
                  </label>
                  <input
                    id="student-fullname"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Masukkan nama lengkap"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="student-class"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Kelas
                  </label>
                  <input
                    id="student-class"
                    name="className"
                    type="text"
                    required
                    value={className}
                    onChange={(e) => {
                      setClassName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Masukkan kelas, misalnya X-1"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-rose-800"
                  >
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-teal-700 active:bg-teal-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-600"
                >
                  <span>MULAI LATIHAN</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Blank safety buffer below content */}
        <div aria-hidden="true" className="h-48 sm:h-64 w-full pointer-events-none select-none" />
      </main>
    </div>
  );
};
