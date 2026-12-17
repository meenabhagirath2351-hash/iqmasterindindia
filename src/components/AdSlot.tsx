import React, { useEffect, useRef } from 'react';
import { ExternalLink, Megaphone } from 'lucide-react';
import type { AdConfig, AdPlacementId } from '../types/ads';
import type { Language } from '../types/iq';

interface AdSlotProps {
  placement: AdPlacementId;
  config: AdConfig;
  lang: Language;
  onImpression: (sponsorId: string) => void;
  onClickSponsor: (sponsorId: string) => void;
  onOpenAdManager: () => void;
}

const SLOT_DIMENSIONS: Record<
  AdPlacementId,
  { label: string; minHeightClass: string }
> = {
  overview_mid: { label: '728 × 90 Leaderboard', minHeightClass: 'min-h-[96px]' },
  exam_sidebar: { label: '300 × 250 Rectangle', minHeightClass: 'min-h-[220px]' },
  results_top: { label: '728 × 90 Leaderboard', minHeightClass: 'min-h-[96px]' },
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export const AdSlot: React.FC<AdSlotProps> = ({
  placement,
  config,
  lang,
  onImpression,
  onClickSponsor,
  onOpenAdManager,
}) => {
  const trackedRef = useRef<string | null>(null);

  const activeSponsor = config.sponsors.find(
    (s) => s.placement === placement && s.enabled
  );
  const pubId = config.adsensePublisherId.trim();
  const adSlotId = (config.slotIds[placement] || '').trim();
  const hasAdSense = Boolean(pubId && adSlotId);

  useEffect(() => {
    if (!config.adsEnabled) return;
    if (activeSponsor && trackedRef.current !== activeSponsor.id) {
      trackedRef.current = activeSponsor.id;
      onImpression(activeSponsor.id);
    }
  }, [config.adsEnabled, activeSponsor, onImpression]);

  useEffect(() => {
    if (!config.adsEnabled || !hasAdSense) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not loaded in local dev preview
    }
  }, [config.adsEnabled, hasAdSense, pubId, adSlotId]);

  if (!config.adsEnabled) return null;

  const meta = SLOT_DIMENSIONS[placement];

  return (
    <aside
      aria-label={lang === 'en' ? 'Advertisement' : 'विज्ञापन'}
      className="w-full space-y-1.5"
    >
      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span>
          {lang === 'en' ? 'Advertisement' : 'विज्ञापन'} · {meta.label}
        </span>
        <button
          type="button"
          onClick={onOpenAdManager}
          className="hover:text-slate-700 transition-colors"
        >
          {lang === 'en' ? 'Manage Ads' : 'विज्ञापन सेटिंग'}
        </button>
      </div>

      {hasAdSense ? (
        <div
          className={`w-full bg-white border border-slate-200 rounded-xl flex items-center justify-center p-2 overflow-hidden ${meta.minHeightClass}`}
        >
          <ins
            className="adsbygoogle block w-full"
            data-ad-client={pubId}
            data-ad-slot={adSlotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : activeSponsor ? (
        <a
          href={activeSponsor.targetUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          onClick={() => onClickSponsor(activeSponsor.id)}
          className={`group block w-full bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-4 sm:p-5 transition-colors ${
            placement === 'exam_sidebar'
              ? 'flex flex-col justify-between gap-4 min-h-[200px]'
              : 'flex flex-col sm:flex-row sm:items-center justify-between gap-4'
          }`}
        >
          <div className="space-y-1">
            <div className="text-xs font-mono text-slate-500">
              {activeSponsor.brandName} ·{' '}
              {lang === 'en' ? 'Sponsored' : 'प्रायोजित'}
            </div>
            <div className="font-display text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
              {lang === 'hi' ? activeSponsor.headlineHi : activeSponsor.headlineEn}
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg whitespace-nowrap shrink-0 self-start sm:self-center">
            <span>{lang === 'hi' ? activeSponsor.ctaHi : activeSponsor.ctaEn}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </a>
      ) : (
        <div
          className={`w-full bg-slate-100/70 border border-dashed border-slate-300 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 ${meta.minHeightClass}`}
        >
          <div className="flex items-center gap-3 text-slate-600">
            <Megaphone className="w-5 h-5 shrink-0 text-slate-500" aria-hidden="true" />
            <div className="text-xs sm:text-sm">
              <div className="font-medium text-slate-800">
                {lang === 'en'
                  ? `Ad Unit Ready (${meta.label})`
                  : `विज्ञापन स्थान तैयार है (${meta.label})`}
              </div>
              <div className="text-xs text-slate-500">
                {lang === 'en'
                  ? 'Add your Google AdSense Slot ID or a direct sponsor banner in Ad Setup.'
                  : 'विज्ञापन सेटअप में अपना Google AdSense Slot ID या डायरेक्ट स्पॉन्सर जोड़ें।'}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAdManager}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg whitespace-nowrap shrink-0"
          >
            {lang === 'en' ? 'Configure Slot' : 'सेटअप करें'}
          </button>
        </div>
      )}
    </aside>
  );
};
