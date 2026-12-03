import React from 'react';
import { Award, Download, Printer, Star, X } from 'lucide-react';
import type { ActiveAge, SubjectId } from '../types/curriculum';
import { SUBJECT_META } from '../data/curriculumIndex';

interface CertificateModalProps {
  studentName: string;
  age: ActiveAge;
  subject: SubjectId;
  starsEarned: number;
  maxStars: number;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  studentName,
  age,
  subject,
  starsEarned,
  maxStars,
  onClose,
}) => {
  const subjectName = SUBJECT_META[subject].name;
  const dateString = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, 1200, 840);

    // Outer Gold Border
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 18;
    ctx.strokeRect(32, 32, 1136, 776);

    // Inner Cobalt Border
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, 1088, 728);

    // Heading
    ctx.fillStyle = '#1E3A8A';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WONDERQUEST ACADEMY', 600, 145);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 56px sans-serif';
    ctx.fillText('Star Achiever Certificate', 600, 225);

    ctx.fillStyle = '#475569';
    ctx.font = '26px sans-serif';
    ctx.fillText('This proud award is presented to', 600, 305);

    // Student Name
    ctx.fillStyle = '#4338CA';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(studentName, 600, 395);

    // Underline
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(280, 420);
    ctx.lineTo(920, 420);
    ctx.stroke();

    // Achievement Details
    ctx.fillStyle = '#1E293B';
    ctx.font = '28px sans-serif';
    ctx.fillText(
      `For completing the Age ${age} ${subjectName} curriculum`,
      600,
      495
    );
    ctx.fillText(
      `with ${starsEarned} out of ${maxStars} Quiz Stars earned!`,
      600,
      542
    );

    // Seal
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(600, 650, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('STAR', 600, 646);
    ctx.fillText('AWARD', 600, 672);

    // Footer Date
    ctx.fillStyle = '#475569';
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Awarded on ${dateString}`, 110, 735);
    ctx.textAlign = 'right';
    ctx.fillText('WonderQuest Learning Studio', 1090, 735);

    const link = document.createElement('a');
    link.download = `${studentName.replace(/\s+/g, '_')}_${subjectName}_Certificate.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Star Achiever Certificate"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl rounded-3xl bg-white p-5 sm:p-8 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer print:hidden"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Printable Certificate Frame */}
        <div
          id="printable-certificate"
          className="rounded-2xl border-8 border-amber-500 bg-amber-50/30 p-6 sm:p-10 text-center"
        >
          <div className="rounded-xl border-2 border-indigo-900/20 bg-white px-6 py-8 sm:px-10">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-indigo-800 uppercase">
              <Award className="h-4 w-4 text-amber-600" />
              <span>WonderQuest Academy</span>
            </div>

            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              Star Achiever Certificate
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              This proud award is presented to
            </p>

            <div className="mt-4 border-b-2 border-slate-200 pb-3 font-display text-3xl sm:text-5xl font-extrabold text-indigo-700">
              {studentName}
            </div>

            <p className="mt-5 text-base sm:text-lg text-slate-800">
              for mastering all topics in{' '}
              <strong className="text-slate-950">
                Age {age} {subjectName}
              </strong>
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2 text-sm font-bold text-amber-900 tabular-nums">
              <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
              <span>
                {starsEarned} / {maxStars} Quiz Stars Earned
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 text-xs font-semibold text-slate-500">
              <span>Date: {dateString}</span>
              <span>WonderQuest Learning Studio</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print Certificate
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download Image (PNG)
          </button>
        </div>
      </div>
    </div>
  );
};
