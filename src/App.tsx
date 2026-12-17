import { useCallback, useEffect, useState } from 'react';
import { ExamWorkspace } from './components/ExamWorkspace';
import { OverviewScreen } from './components/OverviewScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { AdManagerScreen } from './components/AdManagerScreen';
import { InfoPagesScreen, type InfoTab } from './components/InfoPagesScreen';
import {
  calculateEstimatedIQ,
  IQ_QUESTIONS,
  MAX_MARKS,
} from './data/questions';
import type { AdConfig } from './types/ads';
import type {
  AttemptRecord,
  CognitiveDomain,
  DomainStat,
  Language,
  TestMode,
} from './types/iq';

type ScreenView = 'overview' | 'exam' | 'results' | 'ads' | 'info';

const TIMED_SECONDS = 30 * 60; // 30 minutes for 30 questions
const HISTORY_STORAGE_KEY = 'cognimetric180_history_v1';
const LANG_STORAGE_KEY = 'cognimetric180_lang_v1';
const ADS_STORAGE_KEY = 'iqmaster_ad_config_v1';

const DEFAULT_AD_CONFIG: AdConfig = {
  adsEnabled: true,
  adsensePublisherId: '',
  slotIds: {
    overview_mid: '',
    exam_sidebar: '',
    results_top: '',
  },
  sponsors: [],
};

const DOMAIN_KEYS: CognitiveDomain[] = [
  'pattern',
  'numerical',
  'spatial',
  'verbal',
  'analytical',
];

function loadHistory(): AttemptRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadLanguage(): Language {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    return raw === 'en' ? 'en' : 'hi';
  } catch {
    return 'hi';
  }
}

function loadAdConfig(): AdConfig {
  try {
    const raw = localStorage.getItem(ADS_STORAGE_KEY);
    if (!raw) return DEFAULT_AD_CONFIG;
    const parsed = JSON.parse(raw) as Partial<AdConfig>;
    return {
      adsEnabled: parsed.adsEnabled ?? true,
      adsensePublisherId: parsed.adsensePublisherId ?? '',
      slotIds: {
        overview_mid: parsed.slotIds?.overview_mid ?? '',
        exam_sidebar: parsed.slotIds?.exam_sidebar ?? '',
        results_top: parsed.slotIds?.results_top ?? '',
      },
      sponsors: Array.isArray(parsed.sponsors) ? parsed.sponsors : [],
    };
  } catch {
    return DEFAULT_AD_CONFIG;
  }
}

export default function App() {
  const [lang, setLangState] = useState<Language>(() => loadLanguage());
  const [mode, setMode] = useState<TestMode>('timed');
  const [view, setView] = useState<ScreenView>('overview');
  const [infoTab, setInfoTab] = useState<InfoTab>('privacy');
  const [activeSection, setActiveSection] = useState<
    'overview' | 'domains' | 'scoring' | 'history'
  >('overview');

  const [adConfig, setAdConfigState] = useState<AdConfig>(() => loadAdConfig());

  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>(
    {}
  );
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState(TIMED_SECONDS);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [history, setHistory] = useState<AttemptRecord[]>(() => loadHistory());
  const [activeAttempt, setActiveAttempt] = useState<AttemptRecord | null>(
    null
  );

  const setAdConfig = (next: AdConfig) => {
    setAdConfigState(next);
    try {
      localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleAdImpression = useCallback((sponsorId: string) => {
    setAdConfigState((prev) => {
      const updated: AdConfig = {
        ...prev,
        sponsors: prev.sponsors.map((s) =>
          s.id === sponsorId ? { ...s, impressions: s.impressions + 1 } : s
        ),
      };
      try {
        localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  const handleAdClick = useCallback((sponsorId: string) => {
    setAdConfigState((prev) => {
      const updated: AdConfig = {
        ...prev,
        sponsors: prev.sponsors.map((s) =>
          s.id === sponsorId ? { ...s, clicks: s.clicks + 1 } : s
        ),
      };
      try {
        localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  // Load Google AdSense script dynamically when a valid Publisher ID is configured
  useEffect(() => {
    const pubId = adConfig.adsensePublisherId.trim();
    if (!adConfig.adsEnabled || !/^ca-pub-\d{10,20}$/.test(pubId)) return;

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-adsense-client]'
    );
    if (existing?.dataset.adsenseClient === pubId) return;
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.dataset.adsenseClient = pubId;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
      pubId
    )}`;
    document.head.appendChild(script);
  }, [adConfig.adsEnabled, adConfig.adsensePublisherId]);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const gradeAndFinish = useCallback(
    (finalDurationSeconds: number) => {
      let totalMarks = 0;
      let correctCount = 0;
      let wrongCount = 0;
      let skippedCount = 0;

      const domainMap: Record<CognitiveDomain, DomainStat> = {
        pattern: {
          domain: 'pattern',
          correct: 0,
          total: 0,
          earnedMarks: 0,
          maxMarks: 0,
        },
        numerical: {
          domain: 'numerical',
          correct: 0,
          total: 0,
          earnedMarks: 0,
          maxMarks: 0,
        },
        spatial: {
          domain: 'spatial',
          correct: 0,
          total: 0,
          earnedMarks: 0,
          maxMarks: 0,
        },
        verbal: {
          domain: 'verbal',
          correct: 0,
          total: 0,
          earnedMarks: 0,
          maxMarks: 0,
        },
        analytical: {
          domain: 'analytical',
          correct: 0,
          total: 0,
          earnedMarks: 0,
          maxMarks: 0,
        },
      };

      IQ_QUESTIONS.forEach((q) => {
        const stat = domainMap[q.domain];
        stat.total += 1;
        stat.maxMarks += q.marks;

        const chosen = answers[q.id];
        if (!chosen) {
          skippedCount += 1;
        } else if (chosen === q.correctOptionId) {
          correctCount += 1;
          totalMarks += q.marks;
          stat.correct += 1;
          stat.earnedMarks += q.marks;
        } else {
          wrongCount += 1;
        }
      });

      const { iq } = calculateEstimatedIQ(totalMarks);

      const record: AttemptRecord = {
        id: `${Date.now()}`,
        completedAt: new Date().toISOString(),
        mode,
        totalMarks,
        maxMarks: MAX_MARKS,
        correctCount,
        wrongCount,
        skippedCount,
        estimatedIQ: iq,
        durationSeconds: finalDurationSeconds,
        answers: { ...answers },
        domainStats: DOMAIN_KEYS.map((k) => domainMap[k]),
      };

      setHistory((prev) => {
        const updated = [record, ...prev].slice(0, 20);
        try {
          localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore storage errors
        }
        return updated;
      });

      setActiveAttempt(record);
      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [answers, mode]
  );

  // Active exam clock
  useEffect(() => {
    if (view !== 'exam') return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (mode === 'timed') {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [view, mode]);

  // Auto-submit when timed mode hits 0
  useEffect(() => {
    if (view === 'exam' && mode === 'timed' && secondsRemaining === 0) {
      gradeAndFinish(TIMED_SECONDS);
    }
  }, [view, mode, secondsRemaining, gradeAndFinish]);

  const startTest = () => {
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setSecondsRemaining(TIMED_SECONDS);
    setElapsedSeconds(0);
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = (
    questionId: number,
    optionId: 'A' | 'B' | 'C' | 'D'
  ) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleClearAnswer = (questionId: number) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleToggleFlag = (questionId: number) => {
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const scrollToOverviewSection = (
    section: 'overview' | 'domains' | 'scoring' | 'history'
  ) => {
    setActiveSection(section);
    if (view !== 'overview') {
      setView('overview');
      setTimeout(() => {
        const el = document.getElementById(`${section}-section`);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(`${section}-section`);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => {
              if (view !== 'exam') scrollToOverviewSection('overview');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left"
          >
            CogniMetric 180
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              disabled={view === 'exam'}
              onClick={() => scrollToOverviewSection('overview')}
              className="hover:text-slate-900 hover:underline underline-offset-4 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Overview' : 'परिचय'}
            </button>
            <button
              type="button"
              disabled={view === 'exam'}
              onClick={() => scrollToOverviewSection('domains')}
              className="hover:text-slate-900 hover:underline underline-offset-4 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Domains' : 'क्षेत्र'}
            </button>
            <button
              type="button"
              disabled={view === 'exam'}
              onClick={() => {
                setView('ads');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 ${
                view === 'ads' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              {lang === 'en' ? 'Ad Setup' : 'विज्ञापन'}
            </button>
            <button
              type="button"
              disabled={view === 'exam'}
              onClick={() => scrollToOverviewSection('history')}
              className="hover:text-slate-900 hover:underline underline-offset-4 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'History' : 'इतिहास'}
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            {view === 'exam' ? (
              <button
                type="button"
                onClick={() => gradeAndFinish(elapsedSeconds)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'en' ? 'Finish Test' : 'टेस्ट समाप्त करें'}
              </button>
            ) : (
              <button
                type="button"
                onClick={startTest}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'en' ? 'Start 30-Q Test' : '30-प्रश्न टेस्ट शुरू करें'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        {view === 'overview' && (
          <OverviewScreen
            lang={lang}
            setLang={setLang}
            mode={mode}
            setMode={setMode}
            onStart={startTest}
            history={history}
            onViewAttempt={(rec) => {
              setActiveAttempt(rec);
              setView('results');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onClearHistory={handleClearHistory}
            activeSection={activeSection}
            onSelectSection={scrollToOverviewSection}
            adConfig={adConfig}
            onAdImpression={handleAdImpression}
            onAdClick={handleAdClick}
            onOpenAdManager={() => {
              setView('ads');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'exam' && (
          <ExamWorkspace
            lang={lang}
            setLang={setLang}
            mode={mode}
            answers={answers}
            flagged={flagged}
            currentIdx={currentIdx}
            setCurrentIdx={setCurrentIdx}
            onSelectAnswer={handleSelectAnswer}
            onClearAnswer={handleClearAnswer}
            onToggleFlag={handleToggleFlag}
            secondsRemaining={secondsRemaining}
            elapsedSeconds={elapsedSeconds}
            onSubmit={() => gradeAndFinish(elapsedSeconds)}
            onExit={() => setView('overview')}
            adConfig={adConfig}
            onAdImpression={handleAdImpression}
            onAdClick={handleAdClick}
            onOpenAdManager={() => {
              setView('ads');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'results' && activeAttempt && (
          <ResultsScreen
            lang={lang}
            setLang={setLang}
            attempt={activeAttempt}
            onRetake={startTest}
            onBackOverview={() => setView('overview')}
            adConfig={adConfig}
            onAdImpression={handleAdImpression}
            onAdClick={handleAdClick}
            onOpenAdManager={() => {
              setView('ads');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'ads' && (
          <AdManagerScreen
            lang={lang}
            config={adConfig}
            onUpdateConfig={setAdConfig}
            onBack={() => setView('overview')}
            onOpenInfoPage={(tabKey) => {
              setInfoTab(tabKey);
              setView('info');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'info' && (
          <InfoPagesScreen
            lang={lang}
            initialTab={infoTab}
            onBack={() => setView('overview')}
          />
        )}
      </div>

      {/* Clean Minimal Footer with AdSense-required policy links */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            iqmasterindindia.digital ·{' '}
            {lang === 'en'
              ? '30 Questions · 180 Total Marks'
              : '30 प्रश्न · कुल 180 अंक'}
          </span>

          <div className="flex flex-wrap items-center gap-4">
            {(
              [
                { key: 'privacy', en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
                { key: 'about', en: 'About', hi: 'हमारे बारे में' },
                { key: 'terms', en: 'Terms', hi: 'शर्तें' },
                { key: 'contact', en: 'Contact', hi: 'संपर्क' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                disabled={view === 'exam'}
                onClick={() => {
                  setInfoTab(item.key);
                  setView('info');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-slate-900 hover:underline disabled:opacity-40 whitespace-nowrap"
              >
                {item[lang]}
              </button>
            ))}
            <button
              type="button"
              disabled={view === 'exam'}
              onClick={() => {
                setView('ads');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-slate-900 hover:underline disabled:opacity-40 whitespace-nowrap"
            >
              {lang === 'en' ? 'Ad Setup' : 'विज्ञापन सेटअप'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
