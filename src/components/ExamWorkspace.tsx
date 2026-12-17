import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  Send,
  AlertTriangle,
} from 'lucide-react';
import { DOMAIN_META, IQ_QUESTIONS, MAX_MARKS } from '../data/questions';
import type { Language, TestMode } from '../types/iq';
import { PuzzleVisual } from './PuzzleVisual';
import { AdSlot } from './AdSlot';
import type { AdConfig } from '../types/ads';

interface ExamWorkspaceProps {
  lang: Language;
  setLang: (lang: Language) => void;
  mode: TestMode;
  answers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  flagged: Record<number, boolean>;
  currentIdx: number;
  setCurrentIdx: React.Dispatch<React.SetStateAction<number>>;
  onSelectAnswer: (questionId: number, optionId: 'A' | 'B' | 'C' | 'D') => void;
  onClearAnswer: (questionId: number) => void;
  onToggleFlag: (questionId: number) => void;
  secondsRemaining: number;
  elapsedSeconds: number;
  onSubmit: () => void;
  onExit: () => void;
  adConfig: AdConfig;
  onAdImpression: (sponsorId: string) => void;
  onAdClick: (sponsorId: string) => void;
  onOpenAdManager: () => void;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(Math.max(0, totalSeconds) / 60);
  const secs = Math.max(0, totalSeconds) % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  lang,
  setLang,
  mode,
  answers,
  flagged,
  currentIdx,
  setCurrentIdx,
  onSelectAnswer,
  onClearAnswer,
  onToggleFlag,
  secondsRemaining,
  elapsedSeconds,
  onSubmit,
  onExit,
  adConfig,
  onAdImpression,
  onAdClick,
  onOpenAdManager,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const question = IQ_QUESTIONS[currentIdx];
  const selected = answers[question.id];
  const isFlagged = !!flagged[question.id];
  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = IQ_QUESTIONS.length - answeredCount;
  const domainInfo = DOMAIN_META[question.domain];

  // Keyboard navigation: 1-4 / A-D to pick option, Left/Right arrows to move
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (confirmOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const key = e.key.toUpperCase();
      if (key === 'A' || key === '1') {
        onSelectAnswer(question.id, 'A');
      } else if (key === 'B' || key === '2') {
        onSelectAnswer(question.id, 'B');
      } else if (key === 'C' || key === '3') {
        onSelectAnswer(question.id, 'C');
      } else if (key === 'D' || key === '4') {
        onSelectAnswer(question.id, 'D');
      } else if (e.key === 'ArrowRight') {
        setCurrentIdx((idx) => Math.min(IQ_QUESTIONS.length - 1, idx + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIdx((idx) => Math.max(0, idx - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmOpen, onSelectAnswer, question.id, setCurrentIdx]);

  const isLowTime = mode === 'timed' && secondsRemaining <= 180;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Toolbar strip below top header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
        <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600 font-mono tabular-nums">
          <span>
            {lang === 'en'
              ? `Answered ${answeredCount}/30`
              : `उत्तर दिए ${answeredCount}/30`}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {lang === 'en'
              ? `Max ${MAX_MARKS} Marks`
              : `अधिकतम ${MAX_MARKS} अंक`}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === 'hi'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 bg-white rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'en' ? 'Exit Test' : 'बाहर निकलें'}
          </button>
        </div>
      </div>

      {/* Two-zone Exam Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Active Question Stage */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-8 space-y-6">
          {/* Question Metadata Line (Zero-pill) */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {lang === 'en'
                  ? `Question ${String(question.id).padStart(2, '0')} of 30`
                  : `प्रश्न ${String(question.id).padStart(2, '0')} / 30`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{domainInfo.label[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-blue-700 font-medium">
                +{question.marks} {lang === 'en' ? 'Marks' : 'अंक'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleFlag(question.id)}
              aria-pressed={isFlagged}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                isFlagged
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <Flag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isFlagged
                  ? lang === 'en'
                    ? 'Marked for Review'
                    : 'समीक्षा हेतु चिह्नित'
                  : lang === 'en'
                    ? 'Mark for Review'
                    : 'समीक्षा के लिए चिह्नित करें'}
              </span>
            </button>
          </div>

          {/* Question Prompt */}
          <div className="space-y-5">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
              {question.prompt[lang]}
            </h2>

            {question.visual && (
              <div className="flex justify-center sm:justify-start">
                <PuzzleVisual spec={question.visual} />
              </div>
            )}
          </div>

          {/* 4 Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {question.options.map((opt) => {
              const isSelected = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectAnswer(question.id, opt.id)}
                  aria-pressed={isSelected}
                  className={`group text-left p-4 rounded-xl border transition-colors flex items-center gap-3.5 min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'bg-blue-50/80 border-blue-600 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-mono text-sm font-semibold flex items-center justify-center shrink-0 border transition-colors ${
                      isSelected
                        ? 'bg-blue-700 border-blue-700 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 group-hover:border-slate-300'
                    }`}
                  >
                    {opt.id}
                  </span>

                  {opt.visual ? (
                    <div className="flex items-center gap-3 min-w-0">
                      <PuzzleVisual spec={opt.visual} compact />
                      <span className="text-xs text-slate-600 leading-snug">
                        {opt.label[lang]}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm sm:text-base font-medium leading-snug">
                      {opt.label[lang]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                disabled={currentIdx === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'Previous' : 'पिछला'}</span>
              </button>

              {selected && (
                <button
                  type="button"
                  onClick={() => onClearAnswer(question.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Eraser className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Clear' : 'साफ़ करें'}</span>
                </button>
              )}
            </div>

            {currentIdx < IQ_QUESTIONS.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIdx((i) => Math.min(IQ_QUESTIONS.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'en' ? 'Next Question' : 'अगला प्रश्न'}</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'Finish & Grade' : 'सबमिट करें'}</span>
              </button>
            )}
          </div>
        </section>

        {/* Right: Timer & 30-Question Navigator */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Timer Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {mode === 'timed'
                    ? lang === 'en'
                      ? 'Time Remaining'
                      : 'शेष समय'
                    : lang === 'en'
                      ? 'Elapsed Time'
                      : 'बीता हुआ समय'}
                </span>
              </span>
              {isLowTime && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-red-700">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Under 3 min' : '3 मिनट से कम'}</span>
                </span>
              )}
            </div>

            <div
              className={`font-mono tabular-nums text-3xl font-semibold ${
                isLowTime ? 'text-red-700' : 'text-slate-900'
              }`}
            >
              {mode === 'timed'
                ? formatClock(secondsRemaining)
                : formatClock(elapsedSeconds)}
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5">
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-700 transition-[width] duration-200"
                  style={{ width: `${(answeredCount / IQ_QUESTIONS.length) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums">
                <span>
                  {answeredCount} {lang === 'en' ? 'answered' : 'हल'}
                </span>
                <span>
                  {unansweredCount} {lang === 'en' ? 'left' : 'शेष'}
                </span>
              </div>
            </div>
          </div>

          {/* 30-Question Palette */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                {lang === 'en' ? 'Question Navigator (1–30)' : 'प्रश्न मानचित्र (1–30)'}
              </h3>
              {flaggedCount > 0 && (
                <span className="text-xs font-mono tabular-nums text-amber-700">
                  {flaggedCount} {lang === 'en' ? 'flagged' : 'चिह्नित'}
                </span>
              )}
            </div>

            <div className="grid grid-cols-6 gap-2">
              {IQ_QUESTIONS.map((q, idx) => {
                const isCurrent = idx === currentIdx;
                const isAns = !!answers[q.id];
                const isFlag = !!flagged[q.id];

                let cellClass =
                  'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300';
                if (isCurrent) {
                  cellClass =
                    'bg-slate-900 border-slate-900 text-white ring-2 ring-blue-600 ring-offset-1';
                } else if (isFlag) {
                  cellClass = 'bg-amber-50 border-amber-400 text-amber-900';
                } else if (isAns) {
                  cellClass = 'bg-blue-50 border-blue-500 text-blue-900';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`Question ${q.id}`}
                    className={`relative h-10 rounded-lg border font-mono tabular-nums text-xs font-semibold flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${cellClass}`}
                  >
                    <span>{q.id}</span>
                    {isAns && !isCurrent && (
                      <Check
                        className="w-2.5 h-2.5 absolute top-1 right-1 text-blue-700"
                        aria-hidden="true"
                      />
                    )}
                    {isFlag && !isCurrent && (
                      <Flag
                        className="w-2.5 h-2.5 absolute bottom-1 right-1 text-amber-700"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dual-coded legend */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded border border-blue-500 bg-blue-50 inline-flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-blue-700" aria-hidden="true" />
                </span>
                <span>{lang === 'en' ? 'Answered' : 'उत्तर दिया'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded border border-amber-400 bg-amber-50 inline-flex items-center justify-center">
                  <Flag className="w-2.5 h-2.5 text-amber-700" aria-hidden="true" />
                </span>
                <span>{lang === 'en' ? 'Flagged' : 'चिह्नित'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-slate-900 inline-block" />
                <span>{lang === 'en' ? 'Current' : 'वर्तमान'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded border border-slate-200 bg-slate-50 inline-block" />
                <span>{lang === 'en' ? 'Unvisited' : 'शेष'}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Submit & Calculate Score' : 'टेस्ट सबमिट करें'}
              </span>
            </button>
          </div>

          <AdSlot
            placement="exam_sidebar"
            config={adConfig}
            lang={lang}
            onImpression={onAdImpression}
            onClickSponsor={onAdClick}
            onOpenAdManager={onOpenAdManager}
          />
        </aside>
      </div>

      {/* Confirmation Modal */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-5 shadow-xl">
            <div className="space-y-2">
              <h3
                id="submit-dialog-title"
                className="font-display text-lg font-semibold text-slate-900"
              >
                {lang === 'en'
                  ? 'Submit your 30-question test?'
                  : 'क्या आप 30-प्रश्नों का टेस्ट सबमिट करना चाहते हैं?'}
              </h3>
              <p className="text-sm text-slate-600">
                {unansweredCount > 0
                  ? lang === 'en'
                    ? `You have answered ${answeredCount} of 30 questions. ${unansweredCount} unanswered questions will score 0 marks.`
                    : `आपने 30 में से ${answeredCount} प्रश्नों के उत्तर दिए हैं। ${unansweredCount} अनुत्तरित प्रश्नों के 0 अंक होंगे।`
                  : lang === 'en'
                    ? 'All 30 questions have been answered. Ready to compute your 180-mark score and domain report.'
                    : 'सभी 30 प्रश्नों के उत्तर दे दिए गए हैं। आपका 180-अंक परिणाम तैयार करने के लिए सबमिट करें।'}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                {lang === 'en' ? 'Continue Reviewing' : 'समीक्षा जारी रखें'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  onSubmit();
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
              >
                {lang === 'en' ? 'Confirm & Grade' : 'पुष्टि करें और अंक देखें'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
