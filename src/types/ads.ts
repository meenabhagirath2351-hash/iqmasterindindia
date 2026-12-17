export type AdPlacementId = 'overview_mid' | 'exam_sidebar' | 'results_top';

export interface SponsorAd {
  id: string;
  placement: AdPlacementId;
  brandName: string;
  headlineEn: string;
  headlineHi: string;
  ctaEn: string;
  ctaHi: string;
  targetUrl: string;
  enabled: boolean;
  impressions: number;
  clicks: number;
}

export interface AdConfig {
  adsEnabled: boolean;
  adsensePublisherId: string; // e.g. ca-pub-1234567890123456
  slotIds: Record<AdPlacementId, string>;
  sponsors: SponsorAd[];
}
