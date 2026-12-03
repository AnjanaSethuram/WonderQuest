import React from 'react';
import { Printer, X } from 'lucide-react';
import { SUBJECT_META } from '../data/curriculumIndex';
import { generateWorksheet } from '../data/worksheetGenerator';
import type { ActiveAge, TopicDefinition } from '../types/curriculum';

interface WorksheetModalProps {
  age: ActiveAge;
  topic: TopicDefinition;
  onClose: () => void;
}

const PrintableClockSvg: React.FC<{ hour?: number; minute?: number; drawMode?: boolean }> = ({
  hour = 12,
  minute = 0,
  drawMode = false,
}) => {
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  const minuteAngle = minute * 6;

  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0">
      <circle cx="60" cy="60" r="54" fill="#ffffff" stroke="#000000" strokeWidth="2.5" />
      {Array.from({ length: 12 }, (_, idx) => {
        const num = idx + 1;
        const rad = ((num * 30 - 90) * Math.PI) / 180;
        const x = 60 + Math.cos(rad) * 42;
        const y = 60 + Math.sin(rad) * 42;
        return (
          <text
            key={num}
            x={x}
            y={y + 4}
            textAnchor="middle"
            className="fill-black text-[10px] font-bold"
          >
            {num}
          </text>
        );
      })}
      {!drawMode && (
        <>
          <line
            x1="60"
            y1="60"
            x2={60 + Math.sin((hourAngle * Math.PI) / 180) * 26}
            y2={60 - Math.cos((hourAngle * Math.PI) / 180) * 26}
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="60"
            y1="60"
            x2={60 + Math.sin((minuteAngle * Math.PI) / 180) * 38}
            y2={60 - Math.cos((minuteAngle * Math.PI) / 180) * 38}
            stroke="#000000"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
      <circle cx="60" cy="60" r="3" fill="#000000" />
    </svg>
  );
};

export const WorksheetModal: React.FC<WorksheetModalProps> = ({ age, topic, onClose }) => {
  const worksheet = generateWorksheet(topic.id, age);
  const subjectName = SUBJECT_META[topic.subject].name;

  return (
    <div
      id="printable-worksheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Printable Practice Worksheet for ${topic.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto"
    >
      {/* Portrait ink-friendly page sizing */}
      <style>{`@media print { @page { size: portrait; margin: 0.45in; } }`}</style>

      <div
        id="printable-worksheet-dialog"
        className="relative w-full max-w-4xl rounded-3xl bg-white p-5 sm:p-8 shadow-xl max-h-[95vh] overflow-y-auto"
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Ink-Friendly Practice Worksheet
            </h2>
            <p className="text-xs text-slate-600">
              Black-and-white layout designed for easy printing on A4 or Letter paper.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Print Worksheet
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close worksheet preview"
              className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Ink-Friendly Black & White Printable Sheet */}
        <div
          id="printable-worksheet"
          className="border-2 border-black bg-white p-6 text-black"
        >
          {/* Worksheet Header */}
          <div className="border-b-2 border-black pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
              <span>WonderQuest Practice Sheet</span>
              <span>
                {subjectName} · Age {age} Level
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-extrabold text-black">
              {topic.title}
            </h1>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-bold">
              <div>Name: _______________________________</div>
              <div>Date: _______________________</div>
            </div>
            <p className="mt-3 text-xs font-medium text-neutral-800">
              Directions: {worksheet.instructions}
            </p>
          </div>

          {/* Worksheet Questions */}
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {worksheet.items.map((item, idx) => {
              const spanFull =
                item.kind === 'handwriting' || item.kind === 'short-blank';

              return (
                <div
                  key={item.id}
                  className={`border border-black p-3.5 break-inside-avoid ${
                    spanFull ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="text-sm font-bold text-black">
                    {idx + 1}. {item.prompt}
                  </div>

                  {item.kind === 'handwriting' && (
                    <div className="mt-3 space-y-3">
                      <div className="handwriting-line" />
                      <div className="handwriting-line" />
                    </div>
                  )}

                  {item.kind === 'short-blank' && (
                    <div className="mt-3 handwriting-line" />
                  )}

                  {(item.kind === 'column-add' || item.kind === 'column-sub') && (
                    <div className="mt-3 flex justify-center">
                      <div className="font-mono text-xl font-bold tabular-nums text-right">
                        <div className="flex justify-end gap-2 mb-1">
                          <span className="h-5 w-6 border border-dashed border-neutral-600 inline-block" />
                          <span className="h-5 w-6 border border-dashed border-neutral-600 inline-block" />
                          <span className="h-5 w-6 border border-dashed border-neutral-600 inline-block" />
                        </div>
                        <div className="tracking-widest">{item.topNum}</div>
                        <div className="border-b-2 border-black pb-1 tracking-widest">
                          {item.kind === 'column-add' ? '+' : '−'} {item.bottomNum}
                        </div>
                        <div className="mt-1.5 h-8 border border-black bg-white" />
                      </div>
                    </div>
                  )}

                  {(item.kind === 'clock-read' || item.kind === 'clock-draw') && (
                    <div className="mt-3 flex items-center justify-between gap-4">
                      <PrintableClockSvg
                        hour={item.clockHour}
                        minute={item.clockMinute}
                        drawMode={item.kind === 'clock-draw'}
                      />
                      {item.kind === 'clock-read' && (
                        <div className="text-sm font-bold">
                          Time: _____ : _____
                        </div>
                      )}
                    </div>
                  )}

                  {item.kind === 'rupee-sum' && item.rupees && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {item.rupees.map((amt, rIdx) => (
                        <span
                          key={rIdx}
                          className="border-2 border-black px-2.5 py-1 font-mono text-sm font-bold"
                        >
                          ₹{amt}
                        </span>
                      ))}
                      <span className="ml-2 font-mono text-sm font-bold">
                        = ₹_________
                      </span>
                    </div>
                  )}

                  {item.kind === 'array-dots' &&
                    item.rows !== undefined &&
                    item.cols !== undefined && (
                      <div className="mt-3 space-y-2">
                        <div
                          style={{
                            gridTemplateColumns: `repeat(${item.cols}, 16px)`,
                          }}
                          className="grid gap-1.5"
                        >
                          {Array.from({ length: item.rows * item.cols }, (_, d) => (
                            <span
                              key={d}
                              className="h-3.5 w-3.5 rounded-full border-2 border-black inline-block"
                            />
                          ))}
                        </div>
                        <div className="font-mono text-xs font-bold">
                          ____ × ____ = ____
                        </div>
                      </div>
                    )}

                  {item.kind === 'fraction-shade' &&
                    item.fracDen !== undefined && (
                      <div className="mt-3 flex h-8 w-full border-2 border-black">
                        {Array.from({ length: item.fracDen }, (_, seg) => (
                          <div
                            key={seg}
                            className="flex-1 border-r last:border-r-0 border-black"
                          />
                        ))}
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
