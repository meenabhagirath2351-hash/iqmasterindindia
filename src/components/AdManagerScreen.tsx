import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  Plus,
  Trash2,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import type { AdConfig, AdPlacementId, SponsorAd } from '../types/ads';
import type { Language } from '../types/iq';

interface AdManagerScreenProps {
  lang: Language;
  config: AdConfig;
  onUpdateConfig: (next: AdConfig) => void;
  onBack: () => void;
  onOpenInfoPage: (tab: 'privacy' | 'about' | 'terms' | 'contact') => void;
}

const PLACEMENT_LABELS: Record<AdPlacementId, { en: string; hi: string }> = {
  overview_mid: {
    en: 'Home / Overview Banner (728×90)',
    hi: 'होम / परिचय बैनर (728×90)',
  },
  exam_sidebar: {
    en: 'Test Sidebar Rectangle (300×250)',
    hi: 'टेस्ट साइडबार बॉक्स (300×250)',
  },
  results_top: {
    en: 'Results Report Banner (728×90)',
    hi: 'परिणाम रिपोर्ट बैनर (728×90)',
  },
};

export const AdManagerScreen: React.FC<AdManagerScreenProps> = ({
  lang,
  config,
  onUpdateConfig,
  onBack,
  onOpenInfoPage,
}) => {
  const [brandName, setBrandName] = useState('');
  const [headlineHi, setHeadlineHi] = useState('');
  const [headlineEn, setHeadlineEn] = useState('');
  const [ctaHi, setCtaHi] = useState('अभी देखें');
  const [ctaEn, setCtaEn] = useState('Learn More');
  const [targetUrl, setTargetUrl] = useState('https://');
  const [placement, setPlacement] = useState<AdPlacementId>('overview_mid');
  const [copiedAdsTxt, setCopiedAdsTxt] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  const cleanPubNumeric = config.adsensePublisherId
    .trim()
    .replace(/^ca-/, '')
    .replace(/^pub-/, '');

  const adsTxtContent = cleanPubNumeric
    ? `google.com, pub-${cleanPubNumeric}, DIRECT, f08c47fec0942fa0`
    : `google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0`;

  const scriptSnippet = config.adsensePublisherId.trim()
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${config.adsensePublisherId.trim()}" crossorigin="anonymous"></script>`
    : `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>`;

  const handleToggleGlobalAds = () => {
    onUpdateConfig({ ...config, adsEnabled: !config.adsEnabled });
  };

  const handleAddSponsor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim() || (!headlineHi.trim() && !headlineEn.trim())) return;

    const newSponsor: SponsorAd = {
      id: `sp_${Date.now()}`,
      placement,
      brandName: brandName.trim(),
      headlineHi: (headlineHi.trim() || headlineEn.trim()),
      headlineEn: (headlineEn.trim() || headlineHi.trim()),
      ctaHi: ctaHi.trim() || 'अभी देखें',
      ctaEn: ctaEn.trim() || 'Learn More',
      targetUrl: targetUrl.trim().startsWith('http')
        ? targetUrl.trim()
        : `https://${targetUrl.trim()}`,
      enabled: true,
      impressions: 0,
      clicks: 0,
    };

    onUpdateConfig({
      ...config,
      sponsors: [newSponsor, ...config.sponsors],
    });

    setBrandName('');
    setHeadlineHi('');
    setHeadlineEn('');
    setTargetUrl('https://');
  };

  const handleToggleSponsor = (id: string) => {
    onUpdateConfig({
      ...config,
      sponsors: config.sponsors.map((s) =>
        s.id === id ? { ...s, enabled: !s.enabled } : s
      ),
    });
  };

  const handleDeleteSponsor = (id: string) => {
    onUpdateConfig({
      ...config,
      sponsors: config.sponsors.filter((s) => s.id !== id),
    });
  };

  const handleDownloadAdsTxt = () => {
    const blob = new Blob([adsTxtContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ads.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyText = async (text: string, which: 'ads' | 'script') => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === 'ads') {
        setCopiedAdsTxt(true);
        setTimeout(() => setCopiedAdsTxt(false), 2000);
      } else {
        setCopiedScript(true);
        setTimeout(() => setCopiedScript(false), 2000);
      }
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'en' ? 'Back to Test Overview' : 'मुख्य पृष्ठ पर लौटें'}</span>
        </button>

        <button
          type="button"
          onClick={handleToggleGlobalAds}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
            config.adsEnabled
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          {config.adsEnabled ? (
            <ToggleRight className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ToggleLeft className="w-4 h-4" aria-hidden="true" />
          )}
          <span>
            {config.adsEnabled
              ? lang === 'en'
                ? 'Ad Placements: Active'
                : 'विज्ञापन स्थान: चालू'
              : lang === 'en'
                ? 'Ad Placements: Paused'
                : 'विज्ञापन स्थान: बंद'}
          </span>
        </button>
      </div>

      {/* Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-3">
        <div className="text-xs font-mono text-slate-500">
          iqmasterindindia.digital ·{' '}
          {lang === 'en' ? 'Ad Monetization Setup' : 'विज्ञापन और कमाई सेटअप'}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          {lang === 'en'
            ? 'Google AdSense & Direct Sponsor Manager'
            : 'Google AdSense और डायरेक्ट स्पॉन्सर प्रबंधन'}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {lang === 'en'
            ? 'Connect your Google AdSense Publisher ID to monetize traffic automatically, or add direct sponsor banners across the 3 policy-safe ad zones without interrupting active quiz buttons.'
            : 'अपनी वेबसाइट से कमाई शुरू करने के लिए Google AdSense Publisher ID जोड़ें या सीधे स्पॉन्सर बैनर लगाएँ। सभी विज्ञापन स्थान परीक्षा के बटनों से अलग और सुरक्षित दूरी पर रखे गए हैं।'}
        </p>
      </section>

      {/* Google AdSense Configuration & ads.txt */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              {lang === 'en' ? '1. Google AdSense Credentials' : '1. Google AdSense सेटिंग्स'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'en'
                ? 'Enter your Publisher ID and Slot IDs from your AdSense dashboard.'
                : 'अपने AdSense डैशबोर्ड से Publisher ID और तीनों Slot ID यहाँ दर्ज करें।'}
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="adsense-pub-id"
                className="block text-xs font-medium text-slate-700"
              >
                {lang === 'en'
                  ? 'AdSense Publisher ID (e.g. ca-pub-1234567890123456)'
                  : 'AdSense Publisher ID (उदाहरण: ca-pub-1234567890123456)'}
              </label>
              <input
                id="adsense-pub-id"
                type="text"
                value={config.adsensePublisherId}
                onChange={(e) =>
                  onUpdateConfig({ ...config, adsensePublisherId: e.target.value })
                }
                placeholder="ca-pub-xxxxxxxxxxxxxxxx"
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['overview_mid', 'exam_sidebar', 'results_top'] as AdPlacementId[]).map(
                (slotKey) => (
                  <div key={slotKey} className="space-y-1.5">
                    <label
                      htmlFor={`slot-${slotKey}`}
                      className="block text-xs font-medium text-slate-700 truncate"
                    >
                      {PLACEMENT_LABELS[slotKey][lang]}
                    </label>
                    <input
                      id={`slot-${slotKey}`}
                      type="text"
                      value={config.slotIds[slotKey] || ''}
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          slotIds: {
                            ...config.slotIds,
                            [slotKey]: e.target.value,
                          },
                        })
                      }
                      placeholder="Slot ID (e.g. 9876543210)"
                      className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                )
              )}
            </div>
          </div>

          {/* ads.txt & head script */}
          <div className="space-y-4 pt-3 border-t border-slate-200">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  {lang === 'en'
                    ? 'ads.txt File for iqmasterindindia.digital/ads.txt'
                    : 'iqmasterindindia.digital/ads.txt के लिए फ़ाइल'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(adsTxtContent, 'ads')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-50"
                  >
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>{copiedAdsTxt ? (lang === 'en' ? 'Copied' : 'कॉपी हुआ') : (lang === 'en' ? 'Copy' : 'कॉपी')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadAdsTxt}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 border border-blue-200 bg-blue-50 rounded-md hover:bg-blue-100"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" />
                    <span>ads.txt</span>
                  </button>
                </div>
              </div>
              <pre className="p-3 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto">
                {adsTxtContent}
              </pre>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  {lang === 'en'
                    ? 'HTML <head> Verification Tag'
                    : 'वेबसाइट सत्यापन के लिए <head> स्क्रिप्ट'}
                </span>
                <button
                  type="button"
                  onClick={() => copyText(scriptSnippet, 'script')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-50"
                >
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>{copiedScript ? (lang === 'en' ? 'Copied' : 'कॉपी हुआ') : (lang === 'en' ? 'Copy' : 'कॉपी')}</span>
                </button>
              </div>
              <pre className="p-3 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto">
                {scriptSnippet}
              </pre>
            </div>
          </div>
        </div>

        {/* AdSense Approval Readiness Checklist */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {lang === 'en'
              ? 'AdSense Approval Checklist'
              : 'AdSense मंज़ूरी (Approval) चेकलिस्ट'}
          </h2>
          <p className="text-xs text-slate-600">
            {lang === 'en'
              ? 'Essential items required before applying for Google AdSense on iqmasterindindia.digital:'
              : 'iqmasterindindia.digital पर Google AdSense आवेदन से पहले ये आवश्यक शर्तें पूरी हैं:'}
          </p>

          <ul className="space-y-3 text-sm">
            {[
              {
                en: 'Original interactive content (30 bilingual IQ puzzles + solutions)',
                hi: 'मौलिक इंटरैक्टिव सामग्री (30 हिंदी/अंग्रेज़ी IQ प्रश्न और हल)',
                done: true,
              },
              {
                en: 'Privacy Policy, About, Terms & Contact pages included',
                hi: 'गोपनीयता नीति, हमारे बारे में, शर्तें और संपर्क पृष्ठ तैयार हैं',
                done: true,
              },
              {
                en: 'Policy-safe ad zones separated from quiz navigation buttons',
                hi: 'क्विज़ बटनों से अलग और सुरक्षित विज्ञापन स्थान',
                done: true,
              },
              {
                en: 'Publisher ID & ads.txt configured for iqmasterindindia.digital',
                hi: 'iqmasterindindia.digital के लिए Publisher ID और ads.txt सेट करें',
                done: Boolean(config.adsensePublisherId.trim()),
              },
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    item.done ? 'text-emerald-600' : 'text-slate-300'
                  }`}
                  aria-hidden="true"
                />
                <span className={item.done ? 'text-slate-800' : 'text-slate-500'}>
                  {item[lang]}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-2">
            {(
              [
                { key: 'privacy', en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
                { key: 'about', en: 'About Us', hi: 'हमारे बारे में' },
                { key: 'terms', en: 'Terms', hi: 'शर्तें' },
                { key: 'contact', en: 'Contact', hi: 'संपर्क' },
              ] as const
            ).map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => onOpenInfoPage(p.key)}
                className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100"
              >
                {p[lang]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Sponsor Manager */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {lang === 'en'
              ? '2. Direct Sponsor Campaigns (Fallback / Direct Sales)'
              : '2. डायरेक्ट स्पॉन्सर विज्ञापन (सीधे ब्रांड से कमाई)'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {lang === 'en'
              ? 'When AdSense Slot IDs are empty, active sponsor banners display automatically and track real impressions and clicks.'
              : 'जब AdSense Slot ID खाली हो, तो यहाँ जोड़े गए स्पॉन्सर विज्ञापन अपने आप दिखते हैं और असली इम्प्रेशन व क्लिक गिनते हैं।'}
          </p>
        </div>

        <form onSubmit={handleAddSponsor} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-700">
              {lang === 'en' ? 'Placement Slot' : 'विज्ञापन स्थान'}
            </label>
            <select
              value={placement}
              onChange={(e) => setPlacement(e.target.value as AdPlacementId)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
            >
              {(['overview_mid', 'exam_sidebar', 'results_top'] as AdPlacementId[]).map(
                (key) => (
                  <option key={key} value={key}>
                    {PLACEMENT_LABELS[key][lang]}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-700">
              {lang === 'en' ? 'Brand / Sponsor Name' : 'ब्रांड / स्पॉन्सर का नाम'}
            </label>
            <input
              type="text"
              required
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. ExamPrep India' : 'जैसे: ExamPrep India'}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-700">
              {lang === 'en' ? 'Target Link URL' : 'वेबसाइट लिंक (URL)'}
            </label>
            <input
              type="text"
              required
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-3 py-2 text-sm font-mono bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-700">
              {lang === 'en' ? 'Headline (Hindi)' : 'विज्ञापन शीर्षक (हिंदी)'}
            </label>
            <input
              type="text"
              required
              value={headlineHi}
              onChange={(e) => setHeadlineHi(e.target.value)}
              placeholder="प्रतियोगी परीक्षा की तैयारी के लिए फ्री मॉक टेस्ट"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-700">
              {lang === 'en' ? 'Headline (English)' : 'विज्ञापन शीर्षक (अंग्रेज़ी)'}
            </label>
            <input
              type="text"
              value={headlineEn}
              onChange={(e) => setHeadlineEn(e.target.value)}
              placeholder="Free Mock Tests for Competitive Exams"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                {lang === 'en' ? 'Button (HI)' : 'बटन (हिंदी)'}
              </label>
              <input
                type="text"
                value={ctaHi}
                onChange={(e) => setCtaHi(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                {lang === 'en' ? 'Button (EN)' : 'बटन (EN)'}
              </label>
              <input
                type="text"
                value={ctaEn}
                onChange={(e) => setCtaEn(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'en' ? 'Add Sponsor Banner' : 'स्पॉन्सर विज्ञापन जोड़ें'}</span>
            </button>
          </div>
        </form>

        {/* Active Sponsor List */}
        {config.sponsors.length > 0 && (
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">{lang === 'en' ? 'Sponsor' : 'स्पॉन्सर'}</th>
                  <th className="py-2.5 px-4">{lang === 'en' ? 'Slot' : 'स्थान'}</th>
                  <th className="py-2.5 px-4 text-right font-mono tabular-nums">
                    {lang === 'en' ? 'Views' : 'व्यूज़'}
                  </th>
                  <th className="py-2.5 px-4 text-right font-mono tabular-nums">
                    {lang === 'en' ? 'Clicks' : 'क्लिक'}
                  </th>
                  <th className="py-2.5 px-4">{lang === 'en' ? 'Status' : 'स्थिति'}</th>
                  <th className="py-2.5 pl-4 text-right">{lang === 'en' ? 'Action' : 'हटाएँ'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {config.sponsors.map((sp) => (
                  <tr key={sp.id} className="hover:bg-slate-50">
                    <td className="py-3 pr-4">
                      <div className="font-medium text-slate-900">{sp.brandName}</div>
                      <div className="text-xs text-slate-500 truncate max-w-xs">
                        {lang === 'hi' ? sp.headlineHi : sp.headlineEn}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {PLACEMENT_LABELS[sp.placement][lang]}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                      {sp.impressions}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                      {sp.clicks}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleSponsor(sp.id)}
                        className={`text-xs font-medium px-2.5 py-1 rounded border ${
                          sp.enabled
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        {sp.enabled
                          ? lang === 'en'
                            ? 'Active'
                            : 'चालू'
                          : lang === 'en'
                            ? 'Paused'
                            : 'बंद'}
                      </button>
                    </td>
                    <td className="py-3 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteSponsor(sp.id)}
                        aria-label={`Delete ${sp.brandName}`}
                        className="p-1.5 text-slate-400 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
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
