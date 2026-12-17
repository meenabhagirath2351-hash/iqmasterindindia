import React from 'react';
import {
  ArrowRight,
  Clock,
  CheckCircle2,
  BookOpen,
  History,
  Trash2,
} from 'lucide-react';
import { DOMAIN_META, IQ_QUESTIONS, MAX_MARKS } from '../data/questions';
import type {
  AttemptRecord,
  CognitiveDomain,
  Language,
  TestMode,
} from '../types/iq';
import { PuzzleVisual } from './PuzzleVisual';
import { AdSlot } from './AdSlot';
import type { AdConfig } from '../types/ads';

interface OverviewScreenProps {
  lang: Language;
  setLang: (lang: Language) => void;
  mode: TestMode;
  setMode: (mode: TestMode) => void;
  onStart: () => void;
  history: AttemptRecord[];
  onViewAttempt: (attempt: AttemptRecord) => void;
  onClearHistory: () => void;
  activeSection: 'overview' | 'domains' | 'scoring' | 'history';
  onSelectSection: (section: 'overview' | 'domains' | 'scoring' | 'history') => void;
  adConfig: AdConfig;
  onAdImpression: (sponsorId: string) => void;
  onAdClick: (sponsorId: string) => void;
  onOpenAdManager: () => void;
}

const DOMAIN_ORDER: CognitiveDomain[] = [
  'pattern',
  'numerical',
  'spatial',
  'verbal',
  'analytical',
];

export const OverviewScreen: React.FC<OverviewScreenProps> = ({
  lang,
  setLang,
  mode,
  setMode,
  onStart,
  history,
  onViewAttempt,
  onClearHistory,
  activeSection,
  onSelectSection,
  adConfig,
  onAdImpression,
  onAdClick,
  onOpenAdManager,
}) => {
  const sampleQuestion = IQ_QUESTIONS[0];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-slate-500">
              <span>{lang === 'en' ? '30 Questions' : '30 प्रश्न'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'en' ? `${MAX_MARKS} Marks Total` : `कुल ${MAX_MARKS} अंक`}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'en' ? '+6 Marks / Correct' : '+6 अंक / सही उत्तर'}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-tight">
              {lang === 'en'
                ? 'Standardized 30-Question IQ & Cognitive Reasoning Test'
                : 'मानकीकृत 30-प्रश्नों वाली IQ और तार्किक क्षमता परीक्षा'}
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              {lang === 'en'
                ? 'Evaluate pattern recognition, numerical sequences, 3D spatial rotation, verbal deduction, and analytical logic across 30 calibrated problems worth 6 marks each.'
                : 'पैटर्न पहचान, संख्या श्रृंखला, 3D स्थानिक तर्क, शाब्दिक निगमन और विश्लेषणात्मक गणित के 30 प्रश्नों (प्रत्येक 6 अंक, कुल 180 अंक) के साथ अपनी बौद्धिक क्षमता का आकलन करें।'}
            </p>
          </div>

          {/* Configuration Controls */}
          <div className="space-y-5 pt-4 border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-500">
                  {lang === 'en' ? 'Assessment Language' : 'परीक्षा की भाषा'}
                </span>
                <div
                  role="group"
                  aria-label="Language selection"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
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
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      lang === 'hi'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    हिंदी (Hindi)
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-500">
                  {lang === 'en' ? 'Pacing Mode' : 'समय विकल्प'}
                </span>
                <div
                  role="group"
                  aria-label="Pacing mode selection"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => setMode('timed')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      mode === 'timed'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? '30 Min Timed' : '30 मिनट टाइमर'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('untimed')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      mode === 'untimed'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Untimed Practice' : 'बिना समय अभ्यास'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>{lang === 'en' ? 'Start 30-Question Test' : '30 प्रश्नों का टेस्ट शुरू करें'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-slate-500">
                {lang === 'en'
                  ? 'No negative marking · Full step-by-step solutions after submission'
                  : 'कोई नेगेटिव मार्किंग नहीं · सबमिट करने के बाद सभी प्रश्नों के हल'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Preview Stage: Real Sample Puzzle */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
              <span>{lang === 'en' ? 'Sample Matrix Preview' : 'नमूना मैट्रिक्स प्रश्न'}</span>
              <span>{lang === 'en' ? '6 Marks' : '6 अंक'}</span>
            </div>
            <p className="text-sm font-medium text-slate-900">
              {sampleQuestion.prompt[lang]}
            </p>
          </div>

          <div className="flex justify-center py-2">
            {sampleQuestion.visual && <PuzzleVisual spec={sampleQuestion.visual} />}
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>
              {lang === 'en'
                ? 'Keyboard shortcuts supported: A–D & Arrows'
                : 'कीबोर्ड शॉर्टकट उपलब्ध: A–D और ऐरो कुंजियाँ'}
            </span>
            <button
              type="button"
              onClick={() => onSelectSection('domains')}
              className="font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'View 5 Domains' : '5 क्षेत्र देखें'}
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Metric Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            value: '30',
            label: lang === 'en' ? 'Calibrated Questions' : 'मानकीकृत प्रश्न',
          },
          {
            value: '180',
            label: lang === 'en' ? 'Maximum Total Marks' : 'अधिकतम कुल अंक',
          },
          {
            value: '+6 / 0',
            label: lang === 'en' ? 'Marks Per Question' : 'प्रति प्रश्न अंक (सही/गलत)',
          },
          {
            value: '5 × 6',
            label: lang === 'en' ? 'Domains × Questions' : 'बौद्धिक क्षेत्र × प्रश्न',
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-1"
          >
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
              {item.value}
            </div>
            <div className="text-xs sm:text-sm text-slate-600">{item.label}</div>
          </div>
        ))}
      </section>

      <AdSlot
        placement="overview_mid"
        config={adConfig}
        lang={lang}
        onImpression={onAdImpression}
        onClickSponsor={onAdClick}
        onOpenAdManager={onOpenAdManager}
      />

      {/* 5-Domain Breakdown */}
      <section
        id="domains-section"
        className={`bg-white border rounded-xl p-6 sm:p-8 space-y-6 transition-colors ${
          activeSection === 'domains' ? 'border-blue-600' : 'border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {lang === 'en'
                ? 'Cognitive Domains & Marks Distribution'
                : 'संज्ञानात्मक क्षेत्र और अंक वितरण'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'en'
                ? 'Each of the 5 sections contributes exactly 6 questions (36 marks), totaling 30 questions and 180 marks.'
                : 'प्रत्येक 5 अनुभागों में ठीक 6 प्रश्न (36 अंक) हैं, जिससे कुल 30 प्रश्न और 180 अंक बनते हैं।'}
            </p>
          </div>
          <span className="font-mono tabular-nums text-sm font-medium text-slate-700">
            5 × 36 = 180 Marks
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-3 pr-4">{lang === 'en' ? 'Domain' : 'क्षेत्र'}</th>
                <th className="py-3 px-4">{lang === 'en' ? 'Focus Area' : 'मुख्य कौशल'}</th>
                <th className="py-3 px-4 text-right font-mono tabular-nums">
                  {lang === 'en' ? 'Questions' : 'प्रश्न'}
                </th>
                <th className="py-3 pl-4 text-right font-mono tabular-nums">
                  {lang === 'en' ? 'Marks' : 'अंक'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {DOMAIN_ORDER.map((domainKey, idx) => {
                const meta = DOMAIN_META[domainKey];
                return (
                  <tr key={domainKey} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-medium text-slate-900 whitespace-nowrap">
                      0{idx + 1}. {meta.label[lang]}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{meta.description[lang]}</td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      6
                    </td>
                    <td className="py-3.5 pl-4 text-right font-mono tabular-nums font-medium text-slate-900">
                      36
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Scoring & IQ Calibration Guide */}
      <section
        id="scoring-section"
        className={`bg-white border rounded-xl p-6 sm:p-8 space-y-6 transition-colors ${
          activeSection === 'scoring' ? 'border-blue-600' : 'border-slate-200'
        }`}
      >
        <div className="border-b border-slate-200 pb-4">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {lang === 'en'
              ? '180-Mark Scoring & IQ Index Guide'
              : '180-अंक मूल्यांकन और IQ सूचकांक मार्गदर्शिका'}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'en'
              ? 'Every correct response earns +6 marks. Incorrect or skipped questions carry 0 marks.'
              : 'प्रत्येक सही उत्तर पर +6 अंक मिलते हैं। गलत या छोड़े गए प्रश्नों के लिए 0 अंक होते हैं।'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              range: '156 – 180',
              iq: 'IQ 135 – 145',
              band: lang === 'en' ? 'Very Superior' : 'अति श्रेष्ठ',
              note: lang === 'en' ? '26–30 correct answers' : '26–30 सही उत्तर',
            },
            {
              range: '120 – 150',
              iq: 'IQ 120 – 134',
              band: lang === 'en' ? 'Superior Reasoning' : 'उच्चतर तार्किक क्षमता',
              note: lang === 'en' ? '20–25 correct answers' : '20–25 सही उत्तर',
            },
            {
              range: '96 – 114',
              iq: 'IQ 110 – 119',
              band: lang === 'en' ? 'High Average' : 'औसत से ऊपर',
              note: lang === 'en' ? '16–19 correct answers' : '16–19 सही उत्तर',
            },
            {
              range: '0 – 90',
              iq: 'IQ 70 – 109',
              band: lang === 'en' ? 'Average & Developing' : 'सामान्य एवं अभ्यास स्तर',
              note: lang === 'en' ? 'Up to 15 correct answers' : '15 तक सही उत्तर',
            },
          ].map((tier) => (
            <div
              key={tier.range}
              className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5"
            >
              <div className="font-mono tabular-nums text-sm font-semibold text-blue-700">
                {tier.range} {lang === 'en' ? 'Marks' : 'अंक'}
              </div>
              <div className="font-display text-base font-semibold text-slate-900">
                {tier.band}
              </div>
              <div className="text-xs text-slate-600 font-mono tabular-nums">
                {tier.iq} · {tier.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Attempt History */}
      <section
        id="history-section"
        className={`bg-white border rounded-xl p-6 sm:p-8 space-y-5 transition-colors ${
          activeSection === 'history' ? 'border-blue-600' : 'border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <History className="w-5 h-5 text-slate-600" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {lang === 'en' ? 'Saved Attempt History' : 'पिछले परीक्षण परिणाम'}
            </h2>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Clear History' : 'इतिहास मिटाएँ'}</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="py-8 text-center space-y-3">
            <p className="text-sm text-slate-600">
              {lang === 'en'
                ? 'No completed attempts yet. Complete the 30-question test to save your 180-mark score breakdown here.'
                : 'अभी तक कोई परीक्षा पूरी नहीं हुई है। अपना 180-अंक स्कोर रिकॉर्ड करने के लिए 30 प्रश्नों का टेस्ट पूरा करें।'}
            </p>
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-700 border border-blue-200 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Take First Assessment' : 'पहली परीक्षा शुरू करें'}</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">{lang === 'en' ? 'Date' : 'तिथि'}</th>
                  <th className="py-2.5 px-4">{lang === 'en' ? 'Mode' : 'मोड'}</th>
                  <th className="py-2.5 px-4 text-right font-mono tabular-nums">
                    {lang === 'en' ? 'Marks' : 'अंक'}
                  </th>
                  <th className="py-2.5 px-4 text-right font-mono tabular-nums">
                    {lang === 'en' ? 'Correct' : 'सही'}
                  </th>
                  <th className="py-2.5 px-4 text-right font-mono tabular-nums">IQ</th>
                  <th className="py-2.5 pl-4 text-right">{lang === 'en' ? 'Review' : 'समीक्षा'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {history.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50">
                    <td className="py-3 pr-4 text-slate-700 whitespace-nowrap">
                      {new Date(rec.completedAt).toLocaleString(
                        lang === 'hi' ? 'hi-IN' : 'en-US',
                        {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        }
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {rec.mode === 'timed'
                        ? lang === 'en'
                          ? '30m Timed'
                          : '30 मिनट'
                        : lang === 'en'
                          ? 'Untimed'
                          : 'बिना समय'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {rec.totalMarks} / {rec.maxMarks}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                      {rec.correctCount} / 30
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-blue-700">
                      {rec.estimatedIQ}
                    </td>
                    <td className="py-3 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => onViewAttempt(rec)}
                        className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap"
                      >
                        {lang === 'en' ? 'Open Report' : 'रिपोर्ट देखें'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
};
