import React, { useState } from 'react';
import { Award, Download, Printer, Star, Trophy, X } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { SUBJECT_META } from '../data/curriculumIndex';
import type { ActiveAge, SubjectId } from '../types/curriculum';
import { MascotAvatar } from './MascotAvatar';

interface CertificateModalProps {
  age: ActiveAge;
  focusSubject?: SubjectId | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  age,
  focusSubject = null,
  onClose,
}) => {
  const { progress, setStudentName, totalStars, getSubjectStats } = useProgress();
  const [nameInput, setNameInput] = useState(progress.studentName);

  const displayName = nameInput.trim() || 'Young Explorer';
  const dateString = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const allSubjects: SubjectId[] = ['english', 'mathematics', 'science', 'brain-gym'];
  const completedSubjects = allSubjects.filter(
    (sid) => getSubjectStats(age, sid).isComplete
  );

  const summaryText = focusSubject
    ? `for mastering all topics in Age ${age} ${SUBJECT_META[focusSubject].name}`
    : completedSubjects.length > 0
    ? `for outstanding progress in Age ${age} (${completedSubjects
        .map((s) => SUBJECT_META[s].name)
        .join(', ')} completed)`
    : `for dedicated learning and star achievement in Age ${age} WonderQuest Academy`;

  const handleNameChange = (val: string) => {
    setNameInput(val);
    if (val.trim()) {
      setStudentName(val);
    }
  };

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, 1200, 840);

    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 18;
    ctx.strokeRect(32, 32, 1136, 776);

    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, 1088, 728);

    ctx.fillStyle = '#1E3A8A';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WONDERQUEST ACADEMY', 600, 140);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 56px sans-serif';
    ctx.fillText('Star Achiever Certificate', 600, 215);

    ctx.fillStyle = '#475569';
    ctx.font = '26px sans-serif';
    ctx.fillText('This proud award is presented to', 600, 285);

    ctx.fillStyle = '#4338CA';
    ctx.font = 'bold 62px sans-serif';
    ctx.fillText(displayName, 600, 370);

    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(260, 396);
    ctx.lineTo(940, 396);
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.font = '26px sans-serif';
    ctx.fillText(summaryText, 600, 465);
    ctx.fillText(`Total Quiz Stars Earned: ${totalStars} Stars`, 600, 515);

    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(600, 625, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('STAR', 600, 620);
    ctx.fillText('AWARD', 600, 648);

    ctx.fillStyle = '#475569';
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Date: ${dateString}`, 110, 735);
    ctx.textAlign = 'right';
    ctx.fillText('Signature: WonderQuest Educator', 1090, 735);

    const link = document.createElement('a');
    link.download = `${displayName.replace(/\s+/g, '_')}_Star_Achiever_Certificate.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      id="printable-certificate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Star Achiever Certificate"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto"
    >
      {/* Suggest Landscape orientation when printing certificate */}
      <style>{`@media print { @page { size: landscape; margin: 0.35in; } }`}</style>

      <div
        id="printable-certificate-dialog"
        className="relative w-full max-w-4xl rounded-3xl bg-white p-5 sm:p-8 shadow-xl max-h-[95vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate"
          className="no-print absolute right-4 top-4 rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Student Name Input Bar (hidden on print) */}
        <div className="no-print mb-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex-1 min-w-[220px]">
            <label
              htmlFor="cert-student-name"
              className="block text-xs font-bold text-slate-600 mb-1"
            >
              Student Name on Certificate
            </label>
            <input
              id="cert-student-name"
              type="text"
              maxLength={40}
              value={nameInput}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Enter student name..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-bold text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <div className="text-xs font-semibold text-slate-600 tabular-nums">
            {totalStars} Stars Earned · {completedSubjects.length}/3 Subjects Completed (Age {age})
          </div>
        </div>

        {/* Printable Landscape Certificate Frame */}
        <div
          id="printable-certificate"
          className="rounded-2xl border-[10px] border-amber-500 bg-amber-50/40 p-4 sm:p-6 text-center"
        >
          <div className="rounded-xl border-4 border-indigo-900/25 bg-white px-6 py-7 sm:px-12 sm:py-9">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-indigo-800 uppercase">
                <Award className="h-5 w-5 text-amber-600" />
                <span>WonderQuest Academy</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 tabular-nums">
                <span>Age {age} Level</span>
              </div>
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-slate-900">
              Star Achiever Certificate
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              This proud award is presented to
            </p>

            <div className="mt-3 mx-auto max-w-xl border-b-2 border-slate-300 pb-2 font-display text-3xl sm:text-5xl font-extrabold text-indigo-700">
              {displayName}
            </div>

            <p className="mt-4 text-base sm:text-lg text-slate-800 max-w-2xl mx-auto">
              {summaryText}
            </p>

            {/* Stars & Completed Subjects Summary */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              <div className="inline-flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2 text-sm font-bold text-amber-900 tabular-nums">
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                <span>{totalStars} Total Quiz Stars Earned</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-sm font-bold text-emerald-900">
                <Trophy className="h-4 w-4 text-emerald-600" />
                <span>
                  {completedSubjects.length > 0
                    ? `Completed: ${completedSubjects.map((s) => SUBJECT_META[s].name).join(', ')}`
                    : 'Active Explorer Track'}
                </span>
              </div>
            </div>

            {/* Emblem & Signature Row */}
            <div className="mt-7 grid grid-cols-3 items-end gap-4 border-t border-slate-200 pt-5 text-xs font-semibold text-slate-600">
              <div className="text-left">
                <div className="border-b border-slate-400 pb-1 text-sm font-bold text-slate-900">
                  {dateString}
                </div>
                <div className="mt-1">Date Awarded</div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <MascotAvatar
                  mascotId={progress.selectedMascot}
                  equippedAccessories={progress.equippedAccessories}
                  size="md"
                />
                <span className="mt-1 text-[11px] font-bold text-amber-700 uppercase tracking-wider">
                  Official Star Seal
                </span>
              </div>

              <div className="text-right">
                <div className="border-b border-slate-400 pb-1 font-display text-sm italic font-bold text-slate-900">
                  WonderQuest Mentor
                </div>
                <div className="mt-1">Parent / Teacher Signature</div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="no-print mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download PNG
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
};
