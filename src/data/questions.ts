import type { BilingualText, CognitiveDomain, IQQuestion } from '../types/iq';

export const DOMAIN_META: Record<
  CognitiveDomain,
  {
    label: BilingualText;
    shortLabel: BilingualText;
    description: BilingualText;
  }
> = {
  pattern: {
    label: {
      en: 'Pattern & Matrix Reasoning',
      hi: 'पैटर्न और मैट्रिक्स तर्क',
    },
    shortLabel: { en: 'Pattern', hi: 'पैटर्न' },
    description: {
      en: 'Visual rule deduction across grids, symmetries, and geometric transformations.',
      hi: 'ग्रिड, समरूपता और ज्यामितीय परिवर्तनों से दृश्य नियम पहचानना।',
    },
  },
  numerical: {
    label: {
      en: 'Numerical & Sequence Logic',
      hi: 'संख्यात्मक और अनुक्रम तर्क',
    },
    shortLabel: { en: 'Numerical', hi: 'संख्यात्मक' },
    description: {
      en: 'Arithmetic progressions, alternating series, and multi-node number relationships.',
      hi: 'संख्या श्रेणियाँ, वैकल्पिक क्रम और गणितीय संबंध।',
    },
  },
  spatial: {
    label: {
      en: 'Spatial & Visual Reasoning',
      hi: 'स्थानिक और दृश्य तर्क',
    },
    shortLabel: { en: 'Spatial', hi: 'स्थानिक' },
    description: {
      en: 'Mental rotation, mirror reflection, 3D cube folding, and geometric counting.',
      hi: 'मानसिक घूर्णन, दर्पण प्रतिबिंब, घन मोड़ना और आकृति गणना।',
    },
  },
  verbal: {
    label: {
      en: 'Verbal & Relational Deduction',
      hi: 'शाब्दिक और संबंधपरक तर्क',
    },
    shortLabel: { en: 'Verbal', hi: 'शाब्दिक' },
    description: {
      en: 'Syllogisms, analogies, coding ciphers, ranking order, and relational logic.',
      hi: 'न्याय वाक्य, सादृश्य, कूट लेखन, क्रम निर्धारण और संबंध तर्क।',
    },
  },
  analytical: {
    label: {
      en: 'Quantitative & Analytical Logic',
      hi: 'मात्रात्मक और विश्लेषणात्मक तर्क',
    },
    shortLabel: { en: 'Analytical', hi: 'विश्लेषणात्मक' },
    description: {
      en: 'Rate problems, truth-teller puzzles, clock angles, and probability logic.',
      hi: 'कार्य-समय, सत्य-असत्य पहेलियाँ, घड़ी कोण और प्रायिकता तर्क।',
    },
  },
};

export const IQ_QUESTIONS: IQQuestion[] = [
  // =========================================================
  // DOMAIN 1: PATTERN & MATRIX REASONING (Q1 - Q6, 36 Marks)
  // =========================================================
  {
    id: 1,
    domain: 'pattern',
    marks: 6,
    prompt: {
      en: 'Which figure completes the 3×3 pattern matrix?',
      hi: 'कौन-सी आकृति 3×3 पैटर्न मैट्रिक्स को पूरा करती है?',
    },
    visual: { kind: 'matrix-shape-dots' },
    options: [
      {
        id: 'A',
        label: { en: 'Circle with 2 dots', hi: '2 बिंदुओं वाला वृत्त' },
        visual: { kind: 'option-shape-dots', shape: 'circle', dots: 2 },
      },
      {
        id: 'B',
        label: { en: 'Triangle with 2 dots', hi: '2 बिंदुओं वाला त्रिभुज' },
        visual: { kind: 'option-shape-dots', shape: 'triangle', dots: 2 },
      },
      {
        id: 'C',
        label: { en: 'Triangle with 3 dots', hi: '3 बिंदुओं वाला त्रिभुज' },
        visual: { kind: 'option-shape-dots', shape: 'triangle', dots: 3 },
      },
      {
        id: 'D',
        label: { en: 'Square with 2 dots', hi: '2 बिंदुओं वाला वर्ग' },
        visual: { kind: 'option-shape-dots', shape: 'square', dots: 2 },
      },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Each row and column contains each shape once (Circle = 1 dot, Triangle = 2 dots, Square = 3 dots). The missing cell requires the Triangle with 2 dots.',
      hi: 'प्रत्येक पंक्ति और स्तंभ में हर आकृति एक बार आती है (वृत्त = 1 बिंदु, त्रिभुज = 2 बिंदु, वर्ग = 3 बिंदु)। अंतिम स्थान पर 2 बिंदुओं वाला त्रिभुज आएगा।',
    },
  },
  {
    id: 2,
    domain: 'pattern',
    marks: 6,
    prompt: {
      en: 'Identify the missing directional arrow in the bottom-right cell.',
      hi: 'नीचे-दाईं ओर के खाली स्थान में सही दिशा वाला तीर चुनें।',
    },
    visual: { kind: 'matrix-arrow-rot' },
    options: [
      {
        id: 'A',
        label: { en: 'Pointing Up (0°)', hi: 'ऊपर की ओर (0°)' },
        visual: { kind: 'option-arrow', angle: 0 },
      },
      {
        id: 'B',
        label: { en: 'Pointing Down-Right (135°)', hi: 'नीचे-दाईं ओर (135°)' },
        visual: { kind: 'option-arrow', angle: 135 },
      },
      {
        id: 'C',
        label: { en: 'Pointing Left (270°)', hi: 'बाईं ओर (270°)' },
        visual: { kind: 'option-arrow', angle: 270 },
      },
      {
        id: 'D',
        label: { en: 'Pointing Up-Left (315°)', hi: 'ऊपर-बाईं ओर (315°)' },
        visual: { kind: 'option-arrow', angle: 315 },
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Moving left to right rotates the arrow +45° clockwise each step. In row 3: Down (180°) → Down-Left (225°) → Left (270°).',
      hi: 'बाएँ से दाएँ जाने पर तीर हर कदम पर घड़ी की दिशा में +45° घूमता है। तीसरी पंक्ति में: नीचे (180°) → नीचे-बाएँ (225°) → बाएँ (270°)।',
    },
  },
  {
    id: 3,
    domain: 'pattern',
    marks: 6,
    prompt: {
      en: 'In each row, the 3rd grid is formed by combining the first two grids. Find the missing grid.',
      hi: 'प्रत्येक पंक्ति में तीसरी ग्रिड पहली दो ग्रिड के नियम से बनती है। सही ग्रिड चुनें।',
    },
    visual: { kind: 'matrix-xor-grid' },
    options: [
      {
        id: 'A',
        label: { en: 'Top-Left, Bottom-Left, Bottom-Right filled', hi: 'ऊपर-बाएँ, नीचे-बाएँ, नीचे-दाएँ भरा हुआ' },
        visual: { kind: 'option-xor-cell', cells: [true, false, true, true] },
      },
      {
        id: 'B',
        label: { en: 'Only Top-Right filled', hi: 'केवल ऊपर-दाएँ भरा हुआ' },
        visual: { kind: 'option-xor-cell', cells: [false, true, false, false] },
      },
      {
        id: 'C',
        label: { en: 'All four squares filled', hi: 'सभी चारों वर्ग भरे हुए' },
        visual: { kind: 'option-xor-cell', cells: [true, true, true, true] },
      },
      {
        id: 'D',
        label: { en: 'Top-Left and Top-Right filled', hi: 'ऊपर-बाएँ और ऊपर-दाएँ भरे हुए' },
        visual: { kind: 'option-xor-cell', cells: [true, true, false, false] },
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Column 3 follows XOR logic: a square is shaded only if it is shaded in Column 1 OR Column 2, but NOT both. Row 3: [TR, BL, BR] XOR [TL, TR] = [TL, BL, BR].',
      hi: 'तीसरा स्तंभ XOR नियम का पालन करता है: कोई वर्ग तभी भरा होता है जब वह पहले या दूसरे स्तंभ में से किसी एक में भरा हो, दोनों में नहीं। इसलिए उत्तर [TL, BL, BR] होगा।',
    },
  },
  {
    id: 4,
    domain: 'pattern',
    marks: 6,
    prompt: {
      en: 'Which shape continues the visual sequence?',
      hi: 'नीचे दिए गए दृश्य अनुक्रम को कौन-सी आकृति आगे बढ़ाती है?',
    },
    visual: { kind: 'seq-polygon-sides' },
    options: [
      {
        id: 'A',
        label: { en: 'Filled 7-sided Heptagon', hi: 'भरा हुआ 7-भुजा वाला सप्तभुज' },
        visual: { kind: 'option-polygon', sides: 7, filled: true },
      },
      {
        id: 'B',
        label: { en: 'Hollow 7-sided Heptagon', hi: 'खाली 7-भुजा वाला सप्तभुज' },
        visual: { kind: 'option-polygon', sides: 7, filled: false },
      },
      {
        id: 'C',
        label: { en: 'Hollow 8-sided Octagon', hi: 'खाली 8-भुजा वाला अष्टभुज' },
        visual: { kind: 'option-polygon', sides: 8, filled: false },
      },
      {
        id: 'D',
        label: { en: 'Hollow 6-sided Hexagon', hi: 'खाली 6-भुजा वाला षट्भुज' },
        visual: { kind: 'option-polygon', sides: 6, filled: false },
      },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'The number of sides increases by 1 each step (3, 4, 5, 6 → 7), and the fill alternates (hollow, filled, hollow, filled → hollow).',
      hi: 'हर चरण में भुजाओं की संख्या +1 बढ़ती है (3, 4, 5, 6 → 7) और भराव क्रमशः बदलता है (खाली, भरा, खाली, भरा → खाली)।',
    },
  },
  {
    id: 5,
    domain: 'pattern',
    marks: 6,
    prompt: {
      en: 'Determine the missing bar pattern in the 3×3 matrix.',
      hi: '3×3 मैट्रिक्स में खाली स्थान के लिए सही रेखा पैटर्न चुनें।',
    },
    visual: { kind: 'matrix-bars' },
    options: [
      {
        id: 'A',
        label: { en: '2 vertical, 2 horizontal bars', hi: '2 खड़ी, 2 आड़ी रेखाएँ' },
        visual: { kind: 'option-bars', v: 2, h: 2 },
      },
      {
        id: 'B',
        label: { en: '3 vertical, 1 horizontal bar', hi: '3 खड़ी, 1 आड़ी रेखा' },
        visual: { kind: 'option-bars', v: 3, h: 1 },
      },
      {
        id: 'C',
        label: { en: '3 vertical, 2 horizontal bars', hi: '3 खड़ी, 2 आड़ी रेखाएँ' },
        visual: { kind: 'option-bars', v: 3, h: 2 },
      },
      {
        id: 'D',
        label: { en: '1 vertical, 2 horizontal bars', hi: '1 खड़ी, 2 आड़ी रेखाएँ' },
        visual: { kind: 'option-bars', v: 1, h: 2 },
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Vertical bars increase by 1 across columns (1, 2, 3) and horizontal bars increase by 1 down rows (0, 1, 2). The bottom-right cell needs 3 vertical and 2 horizontal bars.',
      hi: 'स्तंभों में बाएँ से दाएँ खड़ी रेखाएँ (1, 2, 3) बढ़ती हैं और पंक्तियों में ऊपर से नीचे आड़ी रेखाएँ (0, 1, 2) बढ़ती हैं। अतः उत्तर 3 खड़ी और 2 आड़ी रेखाएँ हैं।',
    },
  },
  {
    id: 6,
    domain: 'pattern',
    marks: 6,
    prompt: {
      en: 'Apply the same visual transformation from the top pair to the bottom pair.',
      hi: 'ऊपरी जोड़े में लागू हुए नियम को निचले जोड़े पर लागू करके सही आकृति चुनें।',
    },
    visual: { kind: 'analogy-nested' },
    options: [
      {
        id: 'A',
        label: { en: 'Filled triangle enclosing hollow diamond', hi: 'भरा त्रिभुज जिसके अंदर खाली हीरा हो' },
        visual: {
          kind: 'option-nested',
          outer: 'triangle',
          outerFilled: true,
          inner: 'diamond',
          innerFilled: false,
        },
      },
      {
        id: 'B',
        label: { en: 'Hollow triangle enclosing filled diamond', hi: 'खाली त्रिभुज जिसके अंदर भरा हीरा हो' },
        visual: {
          kind: 'option-nested',
          outer: 'triangle',
          outerFilled: false,
          inner: 'diamond',
          innerFilled: true,
        },
      },
      {
        id: 'C',
        label: { en: 'Filled diamond enclosing hollow triangle', hi: 'भरा हीरा जिसके अंदर खाली त्रिभुज हो' },
        visual: {
          kind: 'option-nested',
          outer: 'diamond',
          outerFilled: true,
          inner: 'triangle',
          innerFilled: false,
        },
      },
      {
        id: 'D',
        label: { en: 'Filled triangle enclosing filled diamond', hi: 'भरा त्रिभुज जिसके अंदर भरा हीरा हो' },
        visual: {
          kind: 'option-nested',
          outer: 'triangle',
          outerFilled: true,
          inner: 'diamond',
          innerFilled: true,
        },
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'The outer hollow shape and inner filled shape swap positions and invert their fills. Thus, a hollow diamond with a filled triangle becomes a filled triangle enclosing a hollow diamond.',
      hi: 'बाहरी खाली आकृति और भीतरी भरी आकृति आपस में स्थान और भराव बदल लेती हैं। इसलिए खाली हीरे के अंदर भरा त्रिभुज, भरे त्रिभुज के अंदर खाली हीरे में बदल जाएगा।',
    },
  },

  // =========================================================
  // DOMAIN 2: NUMERICAL & SEQUENCE LOGIC (Q7 - Q12, 36 Marks)
  // =========================================================
  {
    id: 7,
    domain: 'numerical',
    marks: 6,
    prompt: {
      en: 'Find the next number in the sequence: 2, 6, 12, 20, 30, ?',
      hi: 'श्रृंखला में अगली संख्या ज्ञात करें: 2, 6, 12, 20, 30, ?',
    },
    options: [
      { id: 'A', label: { en: '38', hi: '38' } },
      { id: 'B', label: { en: '40', hi: '40' } },
      { id: 'C', label: { en: '42', hi: '42' } },
      { id: 'D', label: { en: '44', hi: '44' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Differences increase by 2 each step: +4, +6, +8, +10, +12. So 30 + 12 = 42 (also n×(n+1) for n=6 → 6×7 = 42).',
      hi: 'अंतर हर कदम पर +2 बढ़ता है: +4, +6, +8, +10, +12। इसलिए 30 + 12 = 42।',
    },
  },
  {
    id: 8,
    domain: 'numerical',
    marks: 6,
    prompt: {
      en: 'What number replaces the question mark? 3, 7, 15, 31, 63, ?',
      hi: 'प्रश्नचिह्न (?) के स्थान पर कौन-सी संख्या आएगी? 3, 7, 15, 31, 63, ?',
    },
    options: [
      { id: 'A', label: { en: '95', hi: '95' } },
      { id: 'B', label: { en: '125', hi: '125' } },
      { id: 'C', label: { en: '127', hi: '127' } },
      { id: 'D', label: { en: '129', hi: '129' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Each term follows (previous × 2) + 1: 63 × 2 + 1 = 127.',
      hi: 'प्रत्येक पद (पिछला पद × 2) + 1 के नियम से बनता है: 63 × 2 + 1 = 127।',
    },
  },
  {
    id: 9,
    domain: 'numerical',
    marks: 6,
    prompt: {
      en: 'Find the missing value in the sequence: 0, 6, 24, 60, 120, ?',
      hi: 'श्रृंखला में लुप्त संख्या ज्ञात करें: 0, 6, 24, 60, 120, ?',
    },
    options: [
      { id: 'A', label: { en: '180', hi: '180' } },
      { id: 'B', label: { en: '210', hi: '210' } },
      { id: 'C', label: { en: '216', hi: '216' } },
      { id: 'D', label: { en: '240', hi: '240' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Each term follows n³ − n: 1³−1=0, 2³−2=6, 3³−3=24, 4³−4=60, 5³−5=120, so 6³−6 = 216 − 6 = 210.',
      hi: 'प्रत्येक संख्या n³ − n सूत्र का पालन करती है: 6³ − 6 = 216 − 6 = 210।',
    },
  },
  {
    id: 10,
    domain: 'numerical',
    marks: 6,
    prompt: {
      en: 'Study the relationship between the outer numbers and the center circle. What is the missing center number?',
      hi: 'बाहरी संख्याओं और बीच के वृत्त के बीच संबंध को समझें। लुप्त केंद्रीय संख्या क्या होगी?',
    },
    visual: { kind: 'number-triads' },
    options: [
      { id: 'A', label: { en: '28', hi: '28' } },
      { id: 'B', label: { en: '32', hi: '32' } },
      { id: 'C', label: { en: '34', hi: '34' } },
      { id: 'D', label: { en: '38', hi: '38' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Rule: (Top × Bottom-Left) + Bottom-Right = Center. Check: 4×3 + 2 = 14; 5×4 + 3 = 23; therefore 6×5 + 4 = 34.',
      hi: 'नियम: (ऊपर × नीचे-बाएँ) + नीचे-दाएँ = केंद्र। अतः 6×5 + 4 = 34।',
    },
  },
  {
    id: 11,
    domain: 'numerical',
    marks: 6,
    prompt: {
      en: 'Complete the alternating number series: 100, 96, 104, 92, 108, ?',
      hi: 'वैकल्पिक संख्या श्रेणी को पूरा करें: 100, 96, 104, 92, 108, ?',
    },
    options: [
      { id: 'A', label: { en: '84', hi: '84' } },
      { id: 'B', label: { en: '88', hi: '88' } },
      { id: 'C', label: { en: '104', hi: '104' } },
      { id: 'D', label: { en: '112', hi: '112' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Two interleaved series: odd positions add +4 (100, 104, 108), while even positions subtract −4 (96, 92, 88).',
      hi: 'यहाँ दो मिश्रित श्रेणियाँ हैं: विषम स्थानों पर +4 (100, 104, 108) और सम स्थानों पर −4 (96, 92, 88)।',
    },
  },
  {
    id: 12,
    domain: 'numerical',
    marks: 6,
    prompt: {
      en: 'Identify the next number: 1, 4, 27, 16, 125, 36, ?',
      hi: 'अगली संख्या पहचानें: 1, 4, 27, 16, 125, 36, ?',
    },
    options: [
      { id: 'A', label: { en: '49', hi: '49' } },
      { id: 'B', label: { en: '216', hi: '216' } },
      { id: 'C', label: { en: '343', hi: '343' } },
      { id: 'D', label: { en: '512', hi: '512' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Odd positions are cubes (1³, 3³, 5³, 7³) and even positions are squares (2², 4², 6²). The 7th term is 7³ = 343.',
      hi: 'विषम स्थान घन हैं (1³, 3³, 5³, 7³) और सम स्थान वर्ग हैं (2², 4², 6²)। सातवाँ पद 7³ = 343 होगा।',
    },
  },

  // =========================================================
  // DOMAIN 3: SPATIAL & VISUAL REASONING (Q13 - Q18, 36 Marks)
  // =========================================================
  {
    id: 13,
    domain: 'spatial',
    marks: 6,
    prompt: {
      en: 'When this 2D net is folded into a closed cube, which letter lies directly opposite to face B?',
      hi: 'जब इस 2D जाल को मोड़कर एक बंद घन बनाया जाता है, तो अक्षर B के ठीक विपरीत कौन-सा अक्षर होगा?',
    },
    visual: { kind: 'cube-net' },
    options: [
      { id: 'A', label: { en: 'Face A', hi: 'फलक A' } },
      { id: 'B', label: { en: 'Face D', hi: 'फलक D' } },
      { id: 'C', label: { en: 'Face E', hi: 'फलक E' } },
      { id: 'D', label: { en: 'Face F', hi: 'फलक F' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'In a linear strip of 4 faces (B-C-D-E), alternate faces end up opposite each other when folded: B is opposite D, C is opposite E, and A is opposite F.',
      hi: 'चार फलकों की सीधी पंक्ति (B-C-D-E) को मोड़ने पर एक छोड़कर एक फलक विपरीत होते हैं: B के विपरीत D, C के विपरीत E, और A के विपरीत F होगा।',
    },
  },
  {
    id: 14,
    domain: 'spatial',
    marks: 6,
    prompt: {
      en: 'Choose the exact vertical mirror reflection across line M.',
      hi: 'दर्पण रेखा M के पार आकृति का सही दर्पण प्रतिबिंब चुनें।',
    },
    visual: { kind: 'mirror-flag' },
    options: [
      {
        id: 'A',
        label: { en: 'Reflected flag, dot bottom-left', hi: 'पलटा हुआ ध्वज, बिंदु नीचे-बाएँ' },
        visual: { kind: 'option-mirror-flag', flipX: true, flipY: false, dotPos: 'bottom-left' },
      },
      {
        id: 'B',
        label: { en: 'Reflected flag, dot bottom-right', hi: 'पलटा हुआ ध्वज, बिंदु नीचे-दाएँ' },
        visual: { kind: 'option-mirror-flag', flipX: true, flipY: false, dotPos: 'bottom-right' },
      },
      {
        id: 'C',
        label: { en: 'Unflipped flag, dot bottom-left', hi: 'सीधा ध्वज, बिंदु नीचे-बाएँ' },
        visual: { kind: 'option-mirror-flag', flipX: false, flipY: false, dotPos: 'bottom-left' },
      },
      {
        id: 'D',
        label: { en: 'Upside-down flag, dot top-left', hi: 'उल्टा ध्वज, बिंदु ऊपर-बाएँ' },
        visual: { kind: 'option-mirror-flag', flipX: true, flipY: true, dotPos: 'top-left' },
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'A vertical mirror flips left and right while preserving top and bottom. The flag points left and the bottom-right dot moves to the bottom-left.',
      hi: 'ऊर्ध्वाधर दर्पण ऊपर-नीचे को समान रखते हुए बाएँ और दाएँ को पलट देता है। इसलिए ध्वज बाईं ओर मुड़ेगा और नीचे-दायाँ बिंदु नीचे-बाएँ आ जाएगा।',
    },
  },
  {
    id: 15,
    domain: 'spatial',
    marks: 6,
    prompt: {
      en: 'Which option shows the figure rotated 90° counter-clockwise (without flipping)?',
      hi: 'कौन-सा विकल्प आकृति को बिना पलटे वामावर्त (90° CCW) घुमाने पर प्राप्त स्थिति दर्शाता है?',
    },
    visual: { kind: 'rotate-l-shape' },
    options: [
      {
        id: 'A',
        label: { en: 'Rotated 90° clockwise', hi: '90° दक्षिणावर्त घुमा हुआ' },
        visual: { kind: 'option-rotate-l', angle: 90 },
      },
      {
        id: 'B',
        label: { en: 'Rotated 180°', hi: '180° घुमा हुआ' },
        visual: { kind: 'option-rotate-l', angle: 180 },
      },
      {
        id: 'C',
        label: { en: 'Rotated 90° counter-clockwise', hi: '90° वामावर्त घुमा हुआ' },
        visual: { kind: 'option-rotate-l', angle: -90 },
      },
      {
        id: 'D',
        label: { en: 'Mirrored and rotated', hi: 'दर्पण प्रतिबिंब और घुमा हुआ' },
        visual: { kind: 'option-rotate-l', angle: -90, mirrored: true },
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Rotating 90° counter-clockwise turns the vertical arm (with the blue circle) to point left at the bottom, and the horizontal arm (with the black square) to point upward on the right.',
      hi: '90° वामावर्त घुमाने पर नीले वृत्त वाली भुजा नीचे बाईं ओर और काले वर्ग वाली भुजा दाईं ओर ऊपर की दिशा में हो जाती है।',
    },
  },
  {
    id: 16,
    domain: 'spatial',
    marks: 6,
    prompt: {
      en: 'How many total unit cubes make up this 3D stepped structure (including hidden supporting cubes)?',
      hi: 'इस 3D सीढ़ीदार संरचना में कुल कितने इकाई घन (छिपे हुए सहारे वाले घनों सहित) हैं?',
    },
    visual: { kind: 'iso-blocks' },
    options: [
      { id: 'A', label: { en: '8 cubes', hi: '8 घन' } },
      { id: 'B', label: { en: '9 cubes', hi: '9 घन' } },
      { id: 'C', label: { en: '10 cubes', hi: '10 घन' } },
      { id: 'D', label: { en: '12 cubes', hi: '12 घन' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Count by column heights from back-left to front: back column = 3, two adjacent step columns = 2 + 2 = 4, and three front base columns = 1 + 1 + 1 = 3. Total = 3 + 4 + 3 = 10 cubes.',
      hi: 'ऊँचाई के अनुसार गिनती: सबसे पीछे 3 घन, मध्य स्तर में 2+2 = 4 घन, और आगे के आधार पर 1+1+1 = 3 घन। कुल = 3 + 4 + 3 = 10 घन।',
    },
  },
  {
    id: 17,
    domain: 'spatial',
    marks: 6,
    prompt: {
      en: 'A square sheet is folded in half vertically, then in half horizontally, and a circular hole is punched in the center. How does it look when unfolded?',
      hi: 'एक वर्गाकार कागज को पहले आधा लंबवत और फिर आधा क्षैतिज मोड़कर बीच में एक गोल छेद किया जाता है। खोलने पर यह कैसा दिखेगा?',
    },
    visual: { kind: 'paper-fold' },
    options: [
      {
        id: 'A',
        label: { en: '1 hole in the center', hi: 'बीच में 1 छेद' },
        visual: { kind: 'option-paper-holes', holes: [true, false, false, false], pattern: 'one-center' },
      },
      {
        id: 'B',
        label: { en: '2 holes on the top half', hi: 'ऊपरी आधे हिस्से में 2 छेद' },
        visual: { kind: 'option-paper-holes', holes: [true, true, false, false], pattern: 'two-top' },
      },
      {
        id: 'C',
        label: { en: '4 symmetric holes (one per quadrant)', hi: '4 सममित छेद (हर चतुर्थांश में एक)' },
        visual: { kind: 'option-paper-holes', holes: [true, true, true, true], pattern: 'four-center' },
      },
      {
        id: 'D',
        label: { en: '2 holes on the left half', hi: 'बाएँ आधे हिस्से में 2 छेद' },
        visual: { kind: 'option-paper-holes', holes: [true, false, true, false], pattern: 'two-left' },
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Folding twice creates 4 overlapping layers. Punching through the center of the folded quadrant pierces all 4 layers, unfolding into 4 symmetric holes.',
      hi: 'दो बार मोड़ने से 4 परतें बनती हैं। मुड़े हुए भाग के बीच में छेद करने से चारों परतों में छेद होता है, जिससे खोलने पर 4 सममित छेद दिखते हैं।',
    },
  },
  {
    id: 18,
    domain: 'spatial',
    marks: 6,
    prompt: {
      en: 'Count the exact total number of triangles in this geometric figure.',
      hi: 'इस ज्यामितीय आकृति में कुल त्रिभुजों की सटीक संख्या गिनें।',
    },
    visual: { kind: 'count-triangles' },
    options: [
      { id: 'A', label: { en: '6 triangles', hi: '6 त्रिभुज' } },
      { id: 'B', label: { en: '7 triangles', hi: '7 त्रिभुज' } },
      { id: 'C', label: { en: '9 triangles', hi: '9 त्रिभुज' } },
      { id: 'D', label: { en: '12 triangles', hi: '12 त्रिभुज' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Each of the 3 horizontal base levels is split into 2 segments by the center line, giving 1 + 2 = 3 triangles per level. Across 3 levels: 3 × 3 = 9 triangles.',
      hi: 'प्रत्येक 3 क्षैतिज स्तरों को मध्य रेखा 2 भागों में बाँटती है, जिससे प्रति स्तर 1 + 2 = 3 त्रिभुज बनते हैं। 3 स्तरों में कुल 3 × 3 = 9 त्रिभुज होंगे।',
    },
  },

  // =========================================================
  // DOMAIN 4: VERBAL & RELATIONAL DEDUCTION (Q19 - Q24, 36 Marks)
  // =========================================================
  {
    id: 19,
    domain: 'verbal',
    marks: 6,
    prompt: {
      en: 'Statements: All laptops are devices. Some devices are wireless. No wireless item is heavy.\nConclusions:\nI. Some devices are not heavy.\nII. Some laptops are wireless.',
      hi: 'कथन: सभी लैपटॉप डिवाइस हैं। कुछ डिवाइस वायरलेस हैं। कोई भी वायरलेस वस्तु भारी नहीं है।\nनिष्कर्ष:\nI. कुछ डिवाइस भारी नहीं हैं।\nII. कुछ लैपटॉप वायरलेस हैं।',
    },
    options: [
      { id: 'A', label: { en: 'Only Conclusion I follows', hi: 'केवल निष्कर्ष I अनुसरण करता है' } },
      { id: 'B', label: { en: 'Only Conclusion II follows', hi: 'केवल निष्कर्ष II अनुसरण करता है' } },
      { id: 'C', label: { en: 'Both I and II follow', hi: 'I और II दोनों अनुसरण करते हैं' } },
      { id: 'D', label: { en: 'Neither I nor II follows', hi: 'न तो I और न ही II अनुसरण करता है' } },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Since some devices are wireless and no wireless item is heavy, those wireless devices cannot be heavy (I follows). Laptops and wireless devices need not overlap (II does not follow).',
      hi: 'क्योंकि कुछ डिवाइस वायरलेस हैं और कोई वायरलेस वस्तु भारी नहीं है, इसलिए वे डिवाइस भारी नहीं हैं (I सत्य है)। लैपटॉप और वायरलेस में संबंध आवश्यक नहीं है (II अनिश्चित है)।',
    },
  },
  {
    id: 20,
    domain: 'verbal',
    marks: 6,
    prompt: {
      en: 'Pointing to a man, Priya said, "His mother is the only daughter of my mother." How is Priya related to that man?',
      hi: 'एक पुरुष की ओर इशारा करते हुए प्रिया ने कहा, "उसकी माँ मेरी माँ की इकलौती बेटी है।" प्रिया उस पुरुष से किस प्रकार संबंधित है?',
    },
    options: [
      { id: 'A', label: { en: 'Sister', hi: 'बहन' } },
      { id: 'B', label: { en: 'Mother', hi: 'माँ' } },
      { id: 'C', label: { en: 'Aunt', hi: 'मौसी / बुआ' } },
      { id: 'D', label: { en: 'Grandmother', hi: 'दादी / नानी' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'The "only daughter of my mother" refers to Priya herself. Since she is the man’s mother, Priya is his Mother.',
      hi: '"मेरी माँ की इकलौती बेटी" का अर्थ स्वयं प्रिया है। अतः प्रिया उस पुरुष की माँ है।',
    },
  },
  {
    id: 21,
    domain: 'verbal',
    marks: 6,
    prompt: {
      en: 'Cartographer : Maps :: Lexicographer : ?',
      hi: 'मानचित्रकार : मानचित्र :: कोशकार (Lexicographer) : ?',
    },
    options: [
      { id: 'A', label: { en: 'Novels', hi: 'उपन्यास' } },
      { id: 'B', label: { en: 'Dictionaries', hi: 'शब्दकोश' } },
      { id: 'C', label: { en: 'Constellations', hi: 'नक्षत्र' } },
      { id: 'D', label: { en: 'Fossils', hi: 'जीवाश्म' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'A cartographer compiles and draws maps; a lexicographer compiles and edits dictionaries.',
      hi: 'जैसे मानचित्रकार मानचित्र बनाता है, वैसे ही कोशकार (Lexicographer) शब्दकोश संकलित करता है।',
    },
  },
  {
    id: 22,
    domain: 'verbal',
    marks: 6,
    prompt: {
      en: 'In a secret code, LOGIC is written as DJHPM. How is SMART written in that same code?',
      hi: 'एक कूट भाषा में LOGIC को DJHPM लिखा जाता है। उसी कूट भाषा में SMART को कैसे लिखा जाएगा?',
    },
    options: [
      { id: 'A', label: { en: 'TNBSU', hi: 'TNBSU' } },
      { id: 'B', label: { en: 'USBNT', hi: 'USBNT' } },
      { id: 'C', label: { en: 'TNSBU', hi: 'TNSBU' } },
      { id: 'D', label: { en: 'USBMT', hi: 'USBMT' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Reverse the word and shift each letter +1 forward: LOGIC → CIGOL → (+1) DJHPM. Applying to SMART: TRAMS → (+1) USBNT.',
      hi: 'शब्द को उल्टा करके हर अक्षर को +1 आगे बढ़ाया गया है: SMART → TRAMS → (+1) USBNT।',
    },
  },
  {
    id: 23,
    domain: 'verbal',
    marks: 6,
    prompt: {
      en: 'Five books (P, Q, R, S, T) are stacked vertically. R is directly above P. Q is below T, and S is between Q and R. If T is at the very top, which book is in the exact middle?',
      hi: 'पाँच किताबें (P, Q, R, S, T) एक के ऊपर एक रखी हैं। R, P के ठीक ऊपर है। Q, T के नीचे है और S, Q तथा R के बीच है। यदि T सबसे ऊपर है, तो ठीक बीच में कौन-सी किताब है?',
    },
    options: [
      { id: 'A', label: { en: 'Book Q', hi: 'किताब Q' } },
      { id: 'B', label: { en: 'Book R', hi: 'किताब R' } },
      { id: 'C', label: { en: 'Book S', hi: 'किताब S' } },
      { id: 'D', label: { en: 'Book P', hi: 'किताब P' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'From top to bottom, the unique stack order is T (1), Q (2), S (3), R (4), P (5). The exact middle (3rd position) is Book S.',
      hi: 'ऊपर से नीचे सही क्रम T, Q, S, R, P है। तीसरे (बीच के) स्थान पर किताब S है।',
    },
  },
  {
    id: 24,
    domain: 'verbal',
    marks: 6,
    prompt: {
      en: 'Which of the following does NOT belong with the other three?',
      hi: 'निम्नलिखित में से कौन अन्य तीन से भिन्न है?',
    },
    options: [
      { id: 'A', label: { en: 'Mercury', hi: 'बुध (Mercury)' } },
      { id: 'B', label: { en: 'Venus', hi: 'शुक्र (Venus)' } },
      { id: 'C', label: { en: 'Titan', hi: 'टाइटन (Titan)' } },
      { id: 'D', label: { en: 'Mars', hi: 'मंगल (Mars)' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Mercury, Venus, and Mars are planets orbiting the Sun, whereas Titan is a moon orbiting Saturn.',
      hi: 'बुध, शुक्र और मंगल ग्रह हैं, जबकि टाइटन शनि का एक उपग्रह (चंद्रमा) है।',
    },
  },

  // =========================================================
  // DOMAIN 5: QUANTITATIVE & ANALYTICAL LOGIC (Q25 - Q30, 36 Marks)
  // =========================================================
  {
    id: 25,
    domain: 'analytical',
    marks: 6,
    prompt: {
      en: 'If 5 machines take 5 minutes to manufacture 5 widgets, how many minutes would 100 machines take to manufacture 100 widgets?',
      hi: 'यदि 5 मशीनें 5 पुर्जे बनाने में 5 मिनट लेती हैं, तो 100 मशीनें 100 पुर्जे बनाने में कितने मिनट लेंगी?',
    },
    options: [
      { id: 'A', label: { en: '1 minute', hi: '1 मिनट' } },
      { id: 'B', label: { en: '5 minutes', hi: '5 मिनट' } },
      { id: 'C', label: { en: '20 minutes', hi: '20 मिनट' } },
      { id: 'D', label: { en: '100 minutes', hi: '100 मिनट' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Each machine makes 1 widget in 5 minutes. Working in parallel, 100 machines each make 1 widget in the exact same 5 minutes.',
      hi: 'प्रत्येक मशीन 5 मिनट में 1 पुर्जा बनाती है। इसलिए 100 मशीनें एक साथ काम करके 5 मिनट में ही 100 पुर्जे बना लेंगी।',
    },
  },
  {
    id: 26,
    domain: 'analytical',
    marks: 6,
    prompt: {
      en: 'A father is currently 3 times as old as his son. In 12 years, he will be twice as old as his son. What is the son’s current age?',
      hi: 'एक पिता की वर्तमान आयु अपने पुत्र की आयु की 3 गुनी है। 12 वर्ष बाद, पिता की आयु पुत्र की आयु की दोगुनी होगी। पुत्र की वर्तमान आयु क्या है?',
    },
    options: [
      { id: 'A', label: { en: '10 years', hi: '10 वर्ष' } },
      { id: 'B', label: { en: '12 years', hi: '12 वर्ष' } },
      { id: 'C', label: { en: '14 years', hi: '14 वर्ष' } },
      { id: 'D', label: { en: '16 years', hi: '16 वर्ष' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Let son = s, father = 3s. In 12 years: 3s + 12 = 2(s + 12) → 3s + 12 = 2s + 24 → s = 12 years.',
      hi: 'माना पुत्र = s, पिता = 3s। 12 वर्ष बाद: 3s + 12 = 2(s + 12) → s = 12 वर्ष।',
    },
  },
  {
    id: 27,
    domain: 'analytical',
    marks: 6,
    prompt: {
      en: 'On an island, Knights always tell the truth and Knaves always lie. You meet A and B. Person A says: "Both of us are Knaves." What are A and B?',
      hi: 'एक द्वीप पर सत्यवादी हमेशा सच बोलते हैं और झूठे हमेशा झूठ बोलते हैं। आप A और B से मिलते हैं। A कहता है: "हम दोनों झूठे हैं।" A और B क्या हैं?',
    },
    options: [
      { id: 'A', label: { en: 'Both A and B are Knaves', hi: 'A और B दोनों झूठे हैं' } },
      { id: 'B', label: { en: 'A is a Knight, B is a Knave', hi: 'A सत्यवादी है, B झूठा है' } },
      { id: 'C', label: { en: 'A is a Knave, B is a Knight', hi: 'A झूठा है, B सत्यवादी है' } },
      { id: 'D', label: { en: 'Both A and B are Knights', hi: 'A और B दोनों सत्यवादी हैं' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'A cannot be a Knight (a Knight wouldn’t claim to be a Knave). So A is a Knave, making his statement false—meaning they are NOT both Knaves. Thus B must be a Knight.',
      hi: 'A सत्यवादी नहीं हो सकता, अन्यथा वह खुद को झूठा नहीं कहता। अतः A झूठा है और उसका कथन असत्य है—मतलब दोनों झूठे नहीं हैं। इसलिए B सत्यवादी है।',
    },
  },
  {
    id: 28,
    domain: 'analytical',
    marks: 6,
    prompt: {
      en: 'What is the smaller angle between the hour hand and the minute hand of an analog clock at 3:30?',
      hi: '3:30 बजे एक घड़ी की घंटे की सुई और मिनट की सुई के बीच का छोटा कोण कितना होगा?',
    },
    options: [
      { id: 'A', label: { en: '60°', hi: '60°' } },
      { id: 'B', label: { en: '75°', hi: '75°' } },
      { id: 'C', label: { en: '82.5°', hi: '82.5°' } },
      { id: 'D', label: { en: '90°', hi: '90°' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'At 3:30, the minute hand is at 180° (pointing at 6). The hour hand is halfway between 3 and 4: 3.5 × 30° = 105°. Angle = 180° − 105° = 75°.',
      hi: '3:30 बजे मिनट की सुई 180° पर होती है और घंटे की सुई 3.5 × 30° = 105° पर होती है। अंतर = 180° − 105° = 75°।',
    },
  },
  {
    id: 29,
    domain: 'analytical',
    marks: 6,
    prompt: {
      en: 'A drawer contains 10 black socks, 12 white socks, and 8 blue socks in complete darkness. What is the minimum number of socks you must pull out to guarantee at least one matching pair of ANY color?',
      hi: 'अंधेरे में एक दराज में 10 काले, 12 सफेद और 8 नीले मोजे हैं। किसी भी एक रंग की कम से कम एक जोड़ी सुनिश्चित करने के लिए न्यूनतम कितने मोजे निकालने होंगे?',
    },
    options: [
      { id: 'A', label: { en: '3 socks', hi: '3 मोजे' } },
      { id: 'B', label: { en: '4 socks', hi: '4 मोजे' } },
      { id: 'C', label: { en: '13 socks', hi: '13 मोजे' } },
      { id: 'D', label: { en: '23 socks', hi: '23 मोजे' } },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'By the Pigeonhole Principle, there are 3 colors. The worst case in 3 draws is 1 black, 1 white, and 1 blue. The 4th sock must match one of the three.',
      hi: 'यहाँ 3 रंग हैं। सबसे खराब स्थिति में पहले 3 मोजे तीनों अलग-अलग रंगों के हो सकते हैं। चौथा मोजा निश्चित रूप से किसी एक रंग से मेल खाएगा।',
    },
  },
  {
    id: 30,
    domain: 'analytical',
    marks: 6,
    prompt: {
      en: 'A patch of lily pads doubles in area every day. If it takes 48 days to cover the entire lake, on which day did it cover half of the lake?',
      hi: 'एक झील में जलकुंभी का क्षेत्रफल हर दिन दोगुना हो जाता है। यदि पूरी झील को ढकने में 48 दिन लगते हैं, तो आधी झील किस दिन ढकी थी?',
    },
    options: [
      { id: 'A', label: { en: 'Day 24', hi: '24वाँ दिन' } },
      { id: 'B', label: { en: 'Day 36', hi: '36वाँ दिन' } },
      { id: 'C', label: { en: 'Day 47', hi: '47वाँ दिन' } },
      { id: 'D', label: { en: 'Day 46', hi: '46वाँ दिन' } },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Since the patch doubles every single day, it must be half of its Day 48 size on the immediately preceding day: Day 47.',
      hi: 'चूँकि क्षेत्रफल हर दिन दोगुना होता है, इसलिए 48वें दिन पूरा होने से ठीक एक दिन पहले यानी 47वें दिन झील आधी ढकी थी।',
    },
  },
];

export const MAX_MARKS = IQ_QUESTIONS.reduce((sum, q) => sum + q.marks, 0); // 180

export function calculateEstimatedIQ(marks: number): {
  iq: number;
  band: BilingualText;
} {
  // Smooth calibrated mapping: 0/180 -> 70, 90/180 -> 105, 144/180 -> 129, 180/180 -> 145
  const ratio = Math.max(0, Math.min(1, marks / MAX_MARKS));
  const iq = Math.round(70 + ratio * 75);

  if (iq >= 135) {
    return {
      iq,
      band: { en: 'Very Superior (Top 1%)', hi: 'अति श्रेष्ठ (शीर्ष 1%)' },
    };
  }
  if (iq >= 120) {
    return {
      iq,
      band: { en: 'Superior Reasoning', hi: 'उच्चतर तार्किक क्षमता' },
    };
  }
  if (iq >= 110) {
    return {
      iq,
      band: { en: 'High Average', hi: 'औसत से ऊपर' },
    };
  }
  if (iq >= 90) {
    return {
      iq,
      band: { en: 'Average Range', hi: 'सामान्य औसत श्रेणी' },
    };
  }
  return {
    iq,
    band: { en: 'Developing Practice', hi: 'अभ्यास स्तर' },
  };
}
