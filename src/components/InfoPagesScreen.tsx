import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import type { Language } from '../types/iq';

export type InfoTab = 'privacy' | 'about' | 'terms' | 'contact';

interface InfoPagesScreenProps {
  lang: Language;
  initialTab: InfoTab;
  onBack: () => void;
}

export const InfoPagesScreen: React.FC<InfoPagesScreenProps> = ({
  lang,
  initialTab,
  onBack,
}) => {
  const [tab, setTab] = useState<InfoTab>(initialTab);
  const [submitted, setSubmitted] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'en' ? 'Back to Home' : 'मुख्य पृष्ठ पर लौटें'}</span>
        </button>

        <div
          role="tablist"
          aria-label="Site policy pages"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
        >
          {(
            [
              { key: 'privacy', en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
              { key: 'about', en: 'About Us', hi: 'हमारे बारे में' },
              { key: 'terms', en: 'Terms', hi: 'शर्तें' },
              { key: 'contact', en: 'Contact', hi: 'संपर्क' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => {
                setTab(item.key);
                setSubmitted(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                tab === item.key
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item[lang]}
            </button>
          ))}
        </div>
      </div>

      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        {tab === 'privacy' && (
          <>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              {lang === 'en'
                ? 'Privacy Policy — iqmasterindindia.digital'
                : 'गोपनीयता नीति — iqmasterindindia.digital'}
            </h1>
            <p className="text-xs font-mono text-slate-500">
              {lang === 'en' ? 'Effective Date: December 2026' : 'प्रभावी तिथि: दिसंबर 2026'}
            </p>
            <p>
              {lang === 'en'
                ? 'At iqmasterindindia.digital, we respect your privacy. Your 30-question IQ test responses, score history, and language preference are stored locally in your own browser storage and are never sold to third parties.'
                : 'iqmasterindindia.digital पर आपकी गोपनीयता का पूरा सम्मान किया जाता है। आपके 30 प्रश्नों के उत्तर, 180 अंकों का स्कोर इतिहास और भाषा की पसंद केवल आपके ब्राउज़र में सुरक्षित रहती है।'}
            </p>
            <h2 className="font-display text-lg font-semibold text-slate-900 pt-2">
              {lang === 'en'
                ? 'Advertising & Third-Party Cookies (Google AdSense)'
                : 'विज्ञापन और थर्ड-पार्टी कुकीज़ (Google AdSense)'}
            </h2>
            <p>
              {lang === 'en'
                ? 'We may display third-party advertisements through Google AdSense and direct sponsors. Google, as a third-party vendor, uses cookies (including the DoubleClick cookie) to serve ads based on a user’s prior visits to this website or other websites. Users may opt out of personalized advertising by visiting Google Ads Settings.'
                : 'हमारी वेबसाइट Google AdSense और डायरेक्ट स्पॉन्सर के माध्यम से विज्ञापन दिखा सकती है। Google और उसके पार्टनर आपकी पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग कर सकते हैं। उपयोगकर्ता Google Ads Settings पर जाकर पर्सनलाइज़्ड विज्ञापनों को बंद कर सकते हैं।'}
            </p>
          </>
        )}

        {tab === 'about' && (
          <>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              {lang === 'en'
                ? 'About IQ Master India (iqmasterindindia.digital)'
                : 'हमारे बारे में — IQ Master India (iqmasterindindia.digital)'}
            </h1>
            <p>
              {lang === 'en'
                ? 'iqmasterindindia.digital is a bilingual (Hindi & English) cognitive reasoning platform designed for students, competitive exam aspirants, and lifelong learners.'
                : 'iqmasterindindia.digital छात्रों, प्रतियोगी परीक्षाओं की तैयारी करने वाले अभ्यर्थियों और तार्किक अभ्यास के इच्छुक लोगों के लिए बनाया गया एक द्विभाषी (हिंदी और अंग्रेज़ी) मंच है।'}
            </p>
            <p>
              {lang === 'en'
                ? 'Our flagship 30-question, 180-mark assessment evaluates five core reasoning domains: Visual Pattern Matrices, Numerical Sequences, Spatial Rotation, Verbal Deduction, and Quantitative Logic — complete with full explanations.'
                : 'हमारी मुख्य 30-प्रश्नों और 180-अंकों की परीक्षा पाँच प्रमुख बौद्धिक क्षेत्रों — पैटर्न मैट्रिक्स, संख्या श्रेणी, स्थानिक तर्क, शाब्दिक निगमन और विश्लेषणात्मक गणित — का आकलन करती है और हर प्रश्न का विस्तृत हल प्रदान करती है।'}
            </p>
          </>
        )}

        {tab === 'terms' && (
          <>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              {lang === 'en'
                ? 'Terms of Use & Educational Disclaimer'
                : 'उपयोग की शर्तें और शैक्षिक अस्वीकरण'}
            </h1>
            <p>
              {lang === 'en'
                ? 'All IQ scores, domain breakdowns, and reasoning exercises on iqmasterindindia.digital are provided strictly for educational practice and self-assessment. They do not constitute a clinical psychological diagnosis.'
                : 'iqmasterindindia.digital पर उपलब्ध सभी IQ स्कोर, प्रश्नावली और व्याख्या केवल शैक्षिक अभ्यास और स्व-मूल्यांकन के उद्देश्य से हैं। यह कोई चिकित्सीय या मनोवैज्ञानिक निदान नहीं है।'}
            </p>
            <p>
              {lang === 'en'
                ? 'Sponsored links and third-party advertisements are clearly labeled as Advertisement or Sponsored. We are not responsible for external websites linked from third-party advertisements.'
                : 'वेबसाइट पर दिखाए जाने वाले सभी विज्ञापन स्पष्ट रूप से "विज्ञापन" या "प्रायोजित" के रूप में चिह्नित होते हैं। किसी बाहरी विज्ञापन लिंक की सामग्री के लिए उनकी संबंधित वेबसाइट जिम्मेदार होगी।'}
            </p>
          </>
        )}

        {tab === 'contact' && (
          <>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              {lang === 'en' ? 'Contact & Sponsorship Inquiries' : 'संपर्क और विज्ञापन पूछताछ'}
            </h1>
            <div className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
              <Mail className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Official Email:' : 'आधिकारिक ईमेल:'}{' '}
                <strong className="font-mono text-slate-900">
                  meenabhagirath2351@gmail.com
                </strong>
              </span>
            </div>

            {submitted ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2.5 text-emerald-800 text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'Thank you! Your inquiry has been recorded. You can also email meenabhagirath2351@gmail.com directly.'
                    : 'धन्यवाद! आपका संदेश दर्ज कर लिया गया है। आप सीधे meenabhagirath2351@gmail.com पर भी ईमेल कर सकते हैं।'}
                </span>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700">
                      {lang === 'en' ? 'Your Name' : 'आपका नाम'}
                    </label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700">
                      {lang === 'en' ? 'Email Address' : 'ईमेल पता'}
                    </label>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-700">
                    {lang === 'en' ? 'Message' : 'संदेश'}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  {lang === 'en' ? 'Send Message' : 'संदेश भेजें'}
                </button>
              </form>
            )}
          </>
        )}
      </article>
    </main>
  );
};
