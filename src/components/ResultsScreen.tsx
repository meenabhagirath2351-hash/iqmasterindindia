import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  calculateEstimatedIQ,
  DOMAIN_META,
  IQ_QUESTIONS,
} from '../data/questions';
import type { AttemptRecord, Language } from '../types/iq';
import { PuzzleVisual } from './PuzzleVisual';
import { AdSlot } from './AdSlot';
import type { AdConfig } from '../types/ads';

interface ResultsScreenProps {
  lang: Language;
  setLang: (lang: Language) => void;
  attempt: AttemptRecord;
  onRetake: () => void;
  onBackOverview: () => void;
  adConfig: AdConfig;
  onAdImpression: (sponsorId: string) => void;
  onAdClick: (sponsorId: string) => void;
  onOpenAdManager: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'incorrect' | 'skipped';

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  lang,
  setLang,
  attempt,
  onRetake,
  onBackOverview,
  adConfig,
  onAdImpression,
  onAdClick,
  onOpenAdManager,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [copied, setCopied] = useState(false);

  const iqInfo = calculateEstimatedIQ(attempt.totalMarks);
  const accuracy =
    attempt.correctCount + attempt.wrongCount > 0
      ? Math.round(
          (attempt.correctCount / (attempt.correctCount + attempt.wrongCount)) *
            100
        )
      : 0;

  const filteredQuestions = IQ_QUESTIONS.filter((q) => {
    const userChoice = attempt.answers[q.id];
    if (filter === 'correct') return userChoice === q.correctOptionId;
    if (filter === 'incorrect')
      return userChoice !== undefined && userChoice !== q.correctOptionId;
    if (filter === 'skipped') return userChoice === undefined;
    return true;
  });

  const handleCopySummary = async () => {
    const lines = [
      `CogniMetric 180 — IQ Assessment Report`,
      `Score: ${attempt.totalMarks} / ${attempt.maxMarks} Marks`,
      `Estimated IQ Index: ${attempt.estimatedIQ} (${iqInfo.band.en})`,
      `Correct: ${attempt.correctCount} | Incorrect: ${attempt.wrongCount} | Skipped: ${attempt.skippedCount}`,
      `Duration: ${formatDuration(attempt.durationSeconds)}`,
      ``,
      `Domain Breakdown:`,
      ...attempt.domainStats.map(
        (d) =>
          `- ${DOMAIN_META[d.domain].label.en}: ${d.earnedMarks}/${d.maxMarks} Marks (${d.correct}/${d.total})`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(attempt, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `iq-report-${attempt.totalMarks}-of-180.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackOverview}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'en' ? 'Back to Overview' : 'मुख्य पृष्ठ पर लौटें'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                lang === 'en'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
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
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {copied
                ? lang === 'en'
                  ? 'Copied'
                  : 'कॉपी हो गया'
                : lang === 'en'
                  ? 'Copy Summary'
                  : 'परिणाम कॉपी करें'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'Download Report' : 'रिपोर्ट डाउनलोड'}</span>
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'Retake Test' : 'दोबारा टेस्ट दें'}</span>
          </button>
        </div>
      </div>

      {/* Score Summary Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-2">
            <div className="text-xs font-mono tabular-nums text-slate-500">
              {lang === 'en'
                ? 'Assessment Complete · 30 Questions · 180 Max Marks'
                : 'परीक्षा पूर्ण · 30 प्रश्न · अधिकतम 180 अंक'}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 font-mono tabular-nums">
              {attempt.totalMarks}{' '}
              <span className="text-xl sm:text-2xl font-normal text-slate-500">
                / {attempt.maxMarks} {lang === 'en' ? 'Marks' : 'अंक'}
              </span>
            </h1>
            <p className="text-sm text-slate-600">
              {lang === 'en' ? 'Cognitive Band:' : 'बौद्धिक श्रेणी:'}{' '}
              <span className="font-semibold text-slate-900">
                {iqInfo.band[lang]}
              </span>{' '}
              ·{' '}
              <span className="font-mono tabular-nums font-semibold text-blue-700">
                {lang === 'en'
                  ? `Estimated IQ ${attempt.estimatedIQ}`
                  : `अनुमानित IQ ${attempt.estimatedIQ}`}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'en' ? 'Correct' : 'सही'}</span>
              </div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900 mt-1">
                {attempt.correctCount}
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-1.5 text-xs text-red-700 font-medium">
                <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'en' ? 'Incorrect' : 'गलत'}</span>
              </div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900 mt-1">
                {attempt.wrongCount}
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'en' ? 'Skipped' : 'छोड़े गए'}</span>
              </div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900 mt-1">
                {attempt.skippedCount}
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-600 font-medium">
                {lang === 'en' ? 'Accuracy / Time' : 'सटीकता / समय'}
              </div>
              <div className="font-mono tabular-nums text-lg font-semibold text-slate-900 mt-1.5">
                {accuracy}% · {formatDuration(attempt.durationSeconds)}
              </div>
            </div>
          </div>
        </div>

        {/* 5-Domain Breakdown */}
        <div className="space-y-4">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {lang === 'en'
              ? 'Domain Performance (36 Marks Each)'
              : 'क्षेत्र-वार प्रदर्शन (प्रत्येक 36 अंक)'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {attempt.domainStats.map((stat) => {
              const pct = Math.round((stat.earnedMarks / stat.maxMarks) * 100);
              return (
                <div
                  key={stat.domain}
                  className="p-4 border border-slate-200 rounded-lg space-y-2.5"
                >
                  <div className="text-xs font-medium text-slate-700 truncate">
                    {DOMAIN_META[stat.domain].label[lang]}
                  </div>
                  <div className="flex items-baseline justify-between font-mono tabular-nums">
                    <span className="text-lg font-semibold text-slate-900">
                      {stat.earnedMarks}/{stat.maxMarks}
                    </span>
                    <span className="text-xs text-slate-500">
                      {stat.correct}/{stat.total} {lang === 'en' ? 'correct' : 'सही'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AdSlot
        placement="results_top"
        config={adConfig}
        lang={lang}
        onImpression={onAdImpression}
        onClickSponsor={onAdClick}
        onOpenAdManager={onOpenAdManager}
      />

      {/* Step-by-Step Solution Review */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {lang === 'en'
                ? 'Complete 30-Question Answer Key & Explanations'
                : 'सभी 30 प्रश्नों की उत्तर कुंजी और व्याख्या'}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              {lang === 'en'
                ? 'Review every puzzle, compare your response, and study the deduction steps.'
                : 'प्रत्येक प्रश्न के अपने उत्तर का मिलान करें और चरण-दर-चरण हल देखें।'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter solutions"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {(
              [
                { key: 'all', en: `All (30)`, hi: `सभी (30)` },
                {
                  key: 'correct',
                  en: `Correct (${attempt.correctCount})`,
                  hi: `सही (${attempt.correctCount})`,
                },
                {
                  key: 'incorrect',
                  en: `Incorrect (${attempt.wrongCount})`,
                  hi: `गलत (${attempt.wrongCount})`,
                },
                {
                  key: 'skipped',
                  en: `Skipped (${attempt.skippedCount})`,
                  hi: `छोड़े (${attempt.skippedCount})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  filter === tab.key
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab[lang]}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-600">
            {lang === 'en'
              ? 'No questions match the selected filter.'
              : 'इस फ़िल्टर में कोई प्रश्न नहीं है।'}
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredQuestions.map((q) => {
              const userChoice = attempt.answers[q.id];
              const isCorrect = userChoice === q.correctOptionId;
              const isSkipped = userChoice === undefined;

              const correctOpt = q.options.find(
                (o) => o.id === q.correctOptionId
              );
              const userOpt = q.options.find((o) => o.id === userChoice);

              return (
                <article key={q.id} className="py-6 first:pt-2 last:pb-2 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        Q{String(q.id).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{DOMAIN_META[q.domain].label[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {isCorrect ? '+6' : '0'} / {q.marks}{' '}
                        {lang === 'en' ? 'Marks' : 'अंक'}
                      </span>
                    </div>

                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Correct (+6)' : 'सही (+6)'}</span>
                      </span>
                    ) : isSkipped ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                        <MinusCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Skipped (0)' : 'छोड़ा गया (0)'}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Incorrect (0)' : 'गलत (0)'}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-base font-medium text-slate-900 whitespace-pre-line">
                    {q.prompt[lang]}
                  </p>

                  {q.visual && (
                    <div className="pt-1">
                      <PuzzleVisual spec={q.visual} />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div
                      className={`p-3.5 rounded-lg border flex items-center gap-3 ${
                        isCorrect
                          ? 'bg-emerald-50/70 border-emerald-200'
                          : isSkipped
                            ? 'bg-slate-50 border-slate-200'
                            : 'bg-red-50/70 border-red-200'
                      }`}
                    >
                      <span className="text-xs font-medium text-slate-600 shrink-0">
                        {lang === 'en' ? 'Your Answer:' : 'आपका उत्तर:'}
                      </span>
                      {userOpt ? (
                        <span className="font-medium text-slate-900 flex items-center gap-2">
                          <span className="font-mono font-semibold">
                            {userOpt.id}.
                          </span>
                          {userOpt.visual && (
                            <PuzzleVisual spec={userOpt.visual} compact />
                          )}
                          <span>{userOpt.label[lang]}</span>
                        </span>
                      ) : (
                        <span className="text-slate-500">
                          {lang === 'en' ? 'Not answered' : 'उत्तर नहीं दिया'}
                        </span>
                      )}
                    </div>

                    <div className="p-3.5 rounded-lg border border-emerald-200 bg-emerald-50/50 flex items-center gap-3">
                      <span className="text-xs font-medium text-emerald-800 shrink-0">
                        {lang === 'en' ? 'Correct Answer:' : 'सही उत्तर:'}
                      </span>
                      {correctOpt && (
                        <span className="font-medium text-slate-900 flex items-center gap-2">
                          <span className="font-mono font-semibold text-emerald-800">
                            {correctOpt.id}.
                          </span>
                          {correctOpt.visual && (
                            <PuzzleVisual spec={correctOpt.visual} compact />
                          )}
                          <span>{correctOpt.label[lang]}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5 leading-relaxed">
                    <span className="font-semibold text-slate-900">
                      {lang === 'en' ? 'Explanation: ' : 'व्याख्या: '}
                    </span>
                    {q.explanation[lang]}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};
