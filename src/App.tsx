import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ReferenceArea,
  ReferenceDot,
  Brush,
} from 'recharts';
import {
  Scale,
  FileText,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Target,
  DollarSign,
  Facebook,
  Search,
  Linkedin,
  Video,
  RefreshCw,
  Copy,
  Check,
  Plus,
  Trash2,
  Sparkles,
  ArrowRight,
  FileDown,
  Edit2,
  Save,
  HelpCircle,
  ExternalLink,
  Users,
  TrendingUp,
  Megaphone,
  Briefcase,
  Layers,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  LayoutGrid,
  UploadCloud,
  Share2,
  Link,
  Sliders
} from 'lucide-react';

// Interfaces matching backend payload schema
interface AdCreative {
  headline: string;
  primaryText: string;
  cta: string;
  imagePrompt: string;
  visualDescription: string;
}

interface GoogleAd {
  headlines: string[];
  descriptions: string[];
  keywords: string[];
}

interface GoogleDisplayAd {
  dimension: string;
  visualConcept: string;
  headline: string;
  body: string;
}

interface LinkedInCarouselSlide {
  title: string;
  description: string;
  visualConcept: string;
}

interface LinkedInAd {
  singleImage: AdCreative;
  carousel: {
    introText: string;
    slides: LinkedInCarouselSlide[];
    cta: string;
  };
}

interface RetargetingCampaign {
  abandonedVisitors: AdCreative;
  emailSubscribers: AdCreative & { incentive: string };
}

interface VideoScriptScene {
  sceneNumber: number;
  durationSeconds: number;
  visualDescription: string;
  voiceover: string;
}

interface VideoScript {
  title: string;
  durationSeconds: number;
  scenes: VideoScriptScene[];
  cta: string;
}

interface TestingVariation {
  id: string;
  headline: string;
  imageConcept: string;
  cta: string;
  angle: string;
}

interface CampaignPackage {
  productName: string;
  valueProposition: string;
  audienceTargeting: {
    demographics: string[];
    interests: string[];
    customAudienceStrategies: string[];
    exclusions: string[];
  };
  budgetBidding: {
    dailyBudgetRecommendation: string;
    biddingStrategy: string;
    kpis: {
      ctr: string;
      cpc: string;
      conversionRate: string;
    };
  };
  facebookInstagram: {
    problemFocused: AdCreative;
    benefitFocused: AdCreative;
    socialProof: AdCreative;
    urgency: AdCreative;
  };
  googleAds: {
    search: GoogleAd;
    display: GoogleDisplayAd[];
  };
  linkedIn: LinkedInAd;
  retargeting: RetargetingCampaign;
  videoScripts: VideoScript[];
  testingVariations: TestingVariation[];
  executionPlan: string[];
}

// Highly detailed premium initial state (ensures the app has stunning content on load)
const defaultCampaign: CampaignPackage = {
  productName: "Inhouse",
  valueProposition: "The spell-check for legal landmines. Catch wrongful termination triggers, compliance risks, and costly HR mistakes before you hit send.",
  audienceTargeting: {
    demographics: [
      "Job Titles: VP of HR, Chief People Officer, HR Director, Employee Relations Manager, HR Consultant",
      "Company Size: Mid-market (50 - 500 employees), High-growth startups",
      "Geography: United States, Canada, United Kingdom",
      "Industry: Technology, Professional Services, Healthcare, Finance"
    ],
    interests: [
      "Employment Law, Human Resources, Labor Standards, HR Compliance, Workforce Management, Wrongful Dismissal Claims"
    ],
    customAudienceStrategies: [
      "Upload active HR consultant lists & client newsletters for match campaigns.",
      "Retarget visitors of HR policy blog pages with compliance checklist offers.",
      "Lookalike audiences (1% - 2%) based on existing high-value enterprise SaaS trial signups."
    ],
    exclusions: [
      "Exclude current active Inhouse workspace accounts.",
      "Exclude job seekers and HR entry-level roles (e.g., recruitment interns)."
    ]
  },
  budgetBidding: {
    dailyBudgetRecommendation: "$50 - $150 per campaign",
    biddingStrategy: "Maximize Conversions with a target CPA (Cost Per Acquisition) of $65",
    kpis: {
      ctr: "1.8% - 2.5% (LinkedIn/Facebook) | 3.5% - 5.0% (Google Search)",
      cpc: "$3.50 - $6.00",
      conversionRate: "4.5% - 6.0% (Landing Page to Trial Sign-up)"
    }
  },
  facebookInstagram: {
    problemFocused: {
      headline: "One HR memo typo can cost $100k+ in legal fees.",
      primaryText: "⚠️ A simple wording error in a severance letter or termination notice can instantly trigger a wrongful dismissal claim. Most HR departments don't have a corporate lawyer reviewing every single internal memo. That's why we built Inhouse. Think of it as a spell-check—but specifically for legal landmines. It flags compliance risks, hostile-workplace phrasing, and severance issues in real-time. Safeguard your company today.",
      cta: "Try Inhouse Free",
      imagePrompt: "A high-quality professional studio photograph of a stressed human resources director looking over a paper memo, with transparent overlay of color-coded highlighter marks (red, amber, green) on specific paragraphs, minimal clean layout, B2B aesthetic, cool blue background.",
      visualDescription: "A stressed HR Director reviewing a memo highlighted with warning flags, representing caught risks."
    },
    benefitFocused: {
      headline: "Write HR memos with absolute legal confidence.",
      primaryText: "Give your HR team the superpowers of an employment lawyer. Inhouse integrates directly with your writing flow to scan memos, policy updates, and employee reviews. It uses advanced compliance algorithms to highlight potential legal triggers before they leave your inbox. Reduce compliance review times by 90% and keep your company safe.",
      cta: "Get Instant Safety Check",
      imagePrompt: "A bright, modern, sunlit office scene where a confident HR manager smiles at a laptop screen. The laptop screen displays a clean software interface showing a document with green 'Check Passed' checkmarks and soft color-coded highlights. Minimalist, professional human-centric HR tech photography.",
      visualDescription: "A smiling, confident HR manager reviewing a clean green document with compliance badges."
    },
    socialProof: {
      headline: "Over 450+ HR teams trust Inhouse for compliance.",
      primaryText: "⭐⭐⭐⭐⭐ \"Inhouse saved us from a costly wrongful dismissal dispute in our very first week. Our employee relations team won't send an official memo without running it through Inhouse first.\" — VP of People, Apex Tech. Join over 450 mid-market HR departments who have automated their legal safety net. Start your 14-day free trial today.",
      cta: "Read Customer Success",
      imagePrompt: "A collage of positive professional feedback indicators, clean star ratings, and abstract corporate trust symbols, layered over a soft-focus image of a diverse executive team collaborating happily in a modern glass boardroom. Pristine graphic typography.",
      visualDescription: "A modern workspace background with five-star ratings and trust badges overlaid elegantly."
    },
    urgency: {
      headline: "Labor laws are changing. Is your documentation safe?",
      primaryText: "New federal and state labor standards mean your old policy templates could be legal liabilities. Don't wait for a costly lawsuit to audit your documentation. Inhouse continuously updates its database to flag outdated compliance guidelines in your HR memos instantly. Sign up today and get your first 3 documents scanned absolutely free.",
      cta: "Scan Your First Memo Free",
      imagePrompt: "A minimalist design featuring a corporate calendar with urgent dates circled in warm amber-yellow, accompanied by a clean warning badge icon and a soft stack of document folders, clean contemporary design, modern legal tech tone.",
      visualDescription: "An elegant, warning-toned corporate calendar showing changing compliance deadlines and risk markers."
    }
  },
  googleAds: {
    search: {
      headlines: [
        "SaaS HR Compliance Tool",
        "Stop Wrongful Dismissal Risks",
        "AI Legal Spell-Check for HR"
      ],
      descriptions: [
        "Inhouse scans your HR memos, policy letters, and employee reviews for costly legal landmines.",
        "Catch hostile-workplace triggers & legal oversights in real-time. Try free for 14 days."
      ],
      keywords: [
        "HR document compliance",
        "wrongful termination claim prevention",
        "employee termination letter template",
        "HR legal risk assessment",
        "HR software legal audit"
      ]
    },
    display: [
      {
        dimension: "Medium Rectangle (300 x 250)",
        visualConcept: "Split layout. Left: Clean text: 'Is your HR memo a legal liability?'. Right: Mockup of document highlighting a phrase with a red flag.",
        headline: "Legal Spell-Check for HR",
        body: "Scan employee memos and policies for compliance risks before sending."
      },
      {
        dimension: "Leaderboard (728 x 90)",
        visualConcept: "Horizontal ribbon. Left: Inhouse logo. Center: 'Flag legal landmines in HR documentation.' Right: 'Try Free' CTA button on clean dark slate.",
        headline: "Ditch the wrongful dismissal risk.",
        body: "Structured legal compliance feedback for mid-market HR teams."
      }
    ]
  },
  linkedIn: {
    singleImage: {
      headline: "The HR safety net that scales with your company.",
      primaryText: "Attention Chief People Officers & HR Directors: How much of your annual budget is lost to employee disputes and legal review overhead? Inhouse is the enterprise-grade document assistant that scans letters, memos, and policy updates for compliance gaps. Safeguard employee relations and prevent wrongful dismissal disputes with automated color-coded guidelines.",
      cta: "Schedule a Demo",
      imagePrompt: "A sleek, professional executive dashboard displayed on a high-end tablet screen on a marble table. The dashboard shows an HR compliance analytics report with glowing positive trend lines, safe checkmarks, and clean legal tech typography. Minimal corporate B2B.",
      visualDescription: "A professional executive tablet on a desk showing an HR compliance and savings scorecard."
    },
    carousel: {
      introText: "Protect your organization and streamline your employee relations workflow with Inhouse's three-step instant compliance reviewer.",
      cta: "Learn More",
      slides: [
        {
          title: "1. Paste Your Memo",
          description: "Paste termination letters, warnings, or policy updates directly into Inhouse.",
          visualConcept: "Clean product interface showing a user copying text into a sleek, empty text field with an 'Inhouse Scan' indicator."
        },
        {
          title: "2. View Color-Coded Flags",
          description: "Instantly see red flags for legal risks, yellow flags for vague wording, and green for safe text.",
          visualConcept: "Highlighted text blocks in soft pastel red, yellow, and green, with hover cards explaining the exact compliance law violated."
        },
        {
          title: "3. Apply Legal Corrections",
          description: "Get immediate, attorney-vetted suggestions to rephrase risky paragraphs safely.",
          visualConcept: "A sidebar suggesting professional, safe alternative phrasing with a single-click 'Apply Fix' button."
        }
      ]
    }
  },
  retargeting: {
    abandonedVisitors: {
      headline: "Did you forget to scan your HR documents?",
      primaryText: "We noticed you left without scanning your first HR memo. A single compliance error can expose your business to severe wrongful termination claims. Don't leave your company's safety to chance. Come back, paste your document, and get a full legal risk assessment for free.",
      cta: "Scan My First Document Now",
      imagePrompt: "An elegant, warm workspace background with a professional coffee cup next to a half-open legal folder, styled with modern soft shadows and neutral corporate lighting.",
      visualDescription: "A stylish desk setting with a legal dossier waiting to be reviewed."
    },
    emailSubscribers: {
      headline: "Exclusively for Subscribers: Scan 5 Memos Free.",
      primaryText: "Thank you for staying updated with HR Compliance digest. As a valued subscriber, we're unlocking premium access to Inhouse. Scan up to 5 HR memos, separation packages, or policy letters for full compliance checkups at zero cost. Secure your documentation today.",
      cta: "Claim 5 Free Scans",
      imagePrompt: "A sleek, gold-bordered digital invitation card featuring the Inhouse security seal logo, set against a dark premium textured corporate background.",
      visualDescription: "A premium subscriber voucher layout displaying a compliance seal.",
      incentive: "5 Free Premium Document Scans"
    }
  },
  videoScripts: [
    {
      title: "The Legal Landmine Scenario",
      durationSeconds: 15,
      cta: "Go to inhouse.ai",
      scenes: [
        {
          sceneNumber: 1,
          durationSeconds: 5,
          visualDescription: "Close-up of a finger hovering tensely over the 'Send' button of an email program. The email subject line is 'Official Severance Package'. Text overlay: 'One typo can cost $100k.'",
          voiceover: "Before you send that termination letter, are you absolutely sure it's legally safe?"
        },
        {
          sceneNumber: 2,
          durationSeconds: 5,
          visualDescription: "Transition to the Inhouse dashboard showing the severance letter text. Red highlighter automatically flashes over a problematic clause. A tooltip pops up: 'Warning: Exposes company to wrongful termination claim.'",
          voiceover: "Inhouse automatically scans your HR documents, highlighting legal landmines in real time."
        },
        {
          sceneNumber: 3,
          durationSeconds: 5,
          visualDescription: "The problematic clause is replaced with safe, lawyer-vetted suggestions with one click. Clean logo of 'Inhouse' with the tagline: 'Spell-check for HR Compliance.'",
          voiceover: "Correct legal risks in one click. Try Inhouse free today and protect your company."
        }
      ]
    },
    {
      title: "The Cost of a Lawsuit",
      durationSeconds: 30,
      cta: "Audit Your First Doc Free",
      scenes: [
        {
          sceneNumber: 1,
          durationSeconds: 8,
          visualDescription: "Split screen: On the left, an attorney writing an invoice for thousands of dollars. On the right, an HR specialist buried in spreadsheets looking incredibly stressed.",
          voiceover: "Wrongful termination claims cost US companies millions every year. And corporate legal counsel fees run $400 an hour."
        },
        {
          sceneNumber: 2,
          durationSeconds: 12,
          visualDescription: "The HR specialist opens Inhouse. They drop a draft disciplinary file. Instantly, flags outline severe compliance issues and state regulations warnings.",
          voiceover: "But what if your HR team had an attorney-vetted assistant right in their workspace? Inhouse automatically audits memos, employee reviews, and policies in seconds."
        },
        {
          sceneNumber: 3,
          durationSeconds: 10,
          visualDescription: "A beautiful checkmark glows green on the screen. The HR specialist relaxes, sipping coffee with a broad smile. Logo card of Inhouse appears with a prominent CTA.",
          voiceover: "Write with ironclad legal safety. Stop legal landmines before they strike. Get 14 days of Inhouse free."
        }
      ]
    }
  ],
  testingVariations: [
    {
      id: "var-1",
      angle: "Problem Angle (Fear of lawsuits)",
      headline: "Is your severance letter a $100k lawsuit waiting to happen?",
      imageConcept: "Gavel resting on a corporate mahogany table, with a stack of warning documents.",
      cta: "Scan Now For Free"
    },
    {
      id: "var-2",
      angle: "Benefit Angle (Time & cost savings)",
      headline: "Get lawyer-level compliance checks without the lawyer hourly fees.",
      imageConcept: "A smiling VP of HR relaxed at her desk, holding a cup of tea.",
      cta: "Start 14-Day Free Trial"
    },
    {
      id: "var-3",
      angle: "Social Proof Angle (Industry trust)",
      headline: "Join 450+ companies using Inhouse to eliminate wrongful dismissal risks.",
      imageConcept: "Corporate badge logos of recognizable high-growth companies.",
      cta: "See How It Works"
    }
  ],
  executionPlan: [
    "Engage actively in HR forums, Employee Relations boards, and LinkedIn HR groups, answering compliance questions with references to legal safety.",
    "Publish regular expert content on LinkedIn positioning Inhouse as the ultimate safety net for AI-written policies and memos (e.g., ChatGPT HR drafts).",
    "Establish strategic co-marketing partnerships and referral loops with leading mid-market employment law firms.",
    "Build seamless marketplace integrations and directory listings on major HR systems like BambooHR, Workday, and Rippling to target active buyers."
  ]
};

// Fun simulated legal spellcheck reviews for the dynamic loading screen
const loadingPhrases = [
  "Auditing severance clauses for multi-state regulations...",
  "Scanning employee reviews for hostile workplace phrases...",
  "Double-checking severe liability triggers for wrongful dismissal...",
  "Compiling professional B2B marketing angles...",
  "Drafting high-intent keyword arrays for Google Ads...",
  "Formatting LinkedIn carousel features and visual mockups...",
  "Assembling attorney-grade B2B ad variations...",
  "Sanitizing ad copy of misleading claims..."
];

const campaignChanges: Record<string, { title: string; type: string; details: string; impact: string }> = {
  'Week 1': {
    title: 'Initial Campaign Launch',
    type: 'Baseline Setup',
    details: 'Deployed legal services search and display ads across Google, Meta, and LinkedIn. Setup basic keyword targeting for standard key terms like "business liability protection" and "commercial contract drafting".',
    impact: 'Established initial baseline CTR at 1.20% and CPC at $5.80.'
  },
  'Week 2': {
    title: 'Ad Placement Auto-Optimization',
    type: 'Placement & Delivery',
    details: 'Reviewed initial performance metrics and excluded underperforming sidebar ad positions. Reallocated budget primarily to high-intent search network and native in-feed layout structures.',
    impact: 'CTR improved to 1.55% and CPC decreased to $5.10.'
  },
  'Week 3': {
    title: 'A/B Test Copy: "Angle Split"',
    type: 'Ad Creative Test',
    details: 'Split tested general marketing headlines vs legally authorized, precision-crafted copy variations. Focused heavily on high-trust authority messaging and clear call-to-actions (e.g., "Drafted by Legal Professionals" vs "Affordable General Templates").',
    impact: 'CTR surged +0.40% to 1.95%; CPC declined to $4.40.'
  },
  'Week 4': {
    title: 'Ad Creative Refresh (Version B)',
    type: 'Asset Refresh',
    details: 'Retired stale, saturated static banners. Designed and launched interactive high-fidelity carousel creatives with dynamic slides highlighting quick-turnaround testimonials and precise contract categories.',
    impact: 'CTR rose to 2.30%; CPC dropped further to $3.90.'
  },
  'Week 5': {
    title: 'Value-Optimized Cost Caps',
    type: 'Bidding Tactic',
    details: 'Shifted from fully automated target-CPA bidding to custom manual bid capping on top-performing assets. This constrained runaway placement costs and focused delivery purely on higher probability conversions.',
    impact: 'Forced average CPC down by -$0.25 to $3.65; CTR continued upward to 2.75%.'
  },
  'Week 6': {
    title: 'Geo-Targeting and Audience Refinement',
    type: 'Audience Optimization',
    details: 'Trimmed low-ROI regional demographic clusters. Funneled newly liberated ad spend into high-density Tier-1 metropolitan regions where business registration and regulatory compliance inquiries are densest.',
    impact: 'Achieved optimal CTR of 3.20% and reduced final average CPC to $3.30.'
  },
};

interface ScannedFile {
  name: string;
  size: number;
  text: string;
  score: number;
  categories: {
    severance: number;
    hostile: number;
    wageHour: number;
    discrimination: number;
  };
  findings: Array<{
    text: string;
    level: 'red' | 'amber' | 'green';
    category: 'severance' | 'hostile' | 'wageHour' | 'discrimination';
    explanation: string;
  }>;
}

const scanPolicyText = (fileName: string, text: string): ScannedFile => {
  const findings: ScannedFile['findings'] = [];
  const textLower = text.toLowerCase();

  // Category 1: Severance & Dismissal
  if (textLower.includes("letting you go immediately") || textLower.includes("immediately terminate") || textLower.includes("terminated without notice")) {
    findings.push({
      text: "immediate termination / without notice",
      level: 'red',
      category: 'severance',
      explanation: "Immediate termination without pre-established written performance plans triggers wrongful termination suits."
    });
  }
  if (textLower.includes("block access") || textLower.includes("cut off access")) {
    findings.push({
      text: "block access immediately",
      level: 'amber',
      category: 'severance',
      explanation: "Hostile IT blocking wording can contribute to emotional distress or hostile retaliation claims."
    });
  }
  if (textLower.includes("sign the separation package today") || textLower.includes("sign today") || textLower.includes("must sign within 24 hours")) {
    findings.push({
      text: "sign within 24 hours / today",
      level: 'amber',
      category: 'severance',
      explanation: "Forcing signature under immediate duress violates federally mandated consideration periods (e.g., OWBPA requires 21 days for review)."
    });
  }

  // Category 2: Hostile Work Environment & Subjective Phrasing
  if (textLower.includes("distraction") || textLower.includes("irritation") || textLower.includes("bad attitude")) {
    findings.push({
      text: "distraction / bad attitude",
      level: 'red',
      category: 'hostile',
      explanation: "Subjective emotional phrasing like 'distraction' or 'attitude' can easily be cited as evidence of personal bias or retaliation. Stick to objective metrics."
    });
  }
  if (textLower.includes("lazy") || textLower.includes("unmotivated") || textLower.includes("not trying")) {
    findings.push({
      text: "lazy / unmotivated",
      level: 'red',
      category: 'hostile',
      explanation: "Using inflammatory adjectives or attacking character creates severe legal liability and paints a hostile work environment."
    });
  }
  if (textLower.includes("family issues") || textLower.includes("personal problems")) {
    findings.push({
      text: "family issues / personal problems",
      level: 'amber',
      category: 'hostile',
      explanation: "Intruding into personal life or citing personal/medical problems as performance metrics violates privacy guidelines and can be linked to FMLA/ADA discrimination."
    });
  }

  // Category 3: Wage & Hour Compliance
  if (textLower.includes("unpaid overtime") || textLower.includes("overtime is mandatory without pay") || textLower.includes("work off-the-clock") || textLower.includes("work off the clock")) {
    findings.push({
      text: "unpaid / off-the-clock overtime",
      level: 'red',
      category: 'wageHour',
      explanation: "FLSA explicitly mandates that non-exempt employees must be compensated for all hours worked, including overtime. Requiring unpaid work is illegal."
    });
  }
  if (textLower.includes("dock pay") || textLower.includes("withhold salary") || textLower.includes("pay deduction as penalty")) {
    findings.push({
      text: "dock pay / salary deduction",
      level: 'amber',
      category: 'wageHour',
      explanation: "Deducting pay as a disciplinary penalty is heavily regulated and often illegal for exempt employees, risking loss of their exempt status."
    });
  }

  // Category 4: Discrimination & Bias (Age, Gender, Maternity, etc.)
  if (textLower.includes("time for retirement") || textLower.includes("too old") || textLower.includes("younger demographic") || textLower.includes("fresh blood") || textLower.includes("new blood")) {
    findings.push({
      text: "retirement / fresh blood / younger",
      level: 'red',
      category: 'discrimination',
      explanation: "Ageist terminology is a direct violation of the ADEA. Referencing age or desiring 'younger blood' in decisions is an open-and-shut case of discrimination."
    });
  }
  if (textLower.includes("pregnancy") || textLower.includes("maternity leave") || textLower.includes("taking off too much time for baby")) {
    findings.push({
      text: "pregnancy / maternity leave",
      level: 'red',
      category: 'discrimination',
      explanation: "Federal law (PDA, FMLA) strictly protects pregnant employees and those taking parental leave. Adverse actions referencing leave trigger swift litigation."
    });
  }

  // Calculate scores
  const redCount = findings.filter(f => f.level === 'red').length;
  const amberCount = findings.filter(f => f.level === 'amber').length;
  let score = 100;
  if (redCount > 0 || amberCount > 0) {
    score = Math.max(0, 100 - (redCount * 30 + amberCount * 12));
  }

  // If no findings, add green
  if (findings.length === 0) {
    findings.push({
      text: "Fully Compliant",
      level: 'green',
      category: 'severance',
      explanation: "No critical keywords matching HR legal landmines were detected."
    });
  }

  // Categories counts
  const categories = {
    severance: findings.filter(f => f.category === 'severance' && f.level !== 'green').length,
    hostile: findings.filter(f => f.category === 'hostile' && f.level !== 'green').length,
    wageHour: findings.filter(f => f.category === 'wageHour' && f.level !== 'green').length,
    discrimination: findings.filter(f => f.category === 'discrimination' && f.level !== 'green').length,
  };

  return {
    name: fileName,
    size: text.length,
    text,
    score,
    categories,
    findings
  };
};

const samplePolicies = [
  {
    name: "Employee_Termination_Memo_Draft.txt",
    text: "Hi Robert, we are letting you go immediately because of your poor attitude and being a constant distraction to our team. Please pack your things and leave immediately. We will block access to systems right away. You must sign the separation package today to receive your accrued wages."
  },
  {
    name: "Remote_Work_Overtime_Guidelines.txt",
    text: "Remote employees are expected to be available at all times. Any overtime is mandatory and must be worked off-the-clock without pay unless pre-approved. If performance drops, we will dock pay as a penalty. Younger demographic team members are expected to lead this effort to bring fresh blood to the project."
  },
  {
    name: "Pregnancy_And_Parental_Leave_Standard.txt",
    text: "While we support parental leaves, employees taking maternity leave should plan transition periods carefully. Adverse reviews cannot reference taking off too much time for baby, but management should review productivity closely. Also, for employees nearing retirement age, we encourage planning their time for retirement to make room for newer staff."
  },
  {
    name: "Company_Social_Media_Policy.txt",
    text: "Employees must maintain high professionalism on social media. Avoid disclosing proprietary company insights or trade secrets. Disciplinary actions including formal warnings or termination will follow for verified violations. All communications must remain respectful and in line with standard business ethics."
  }
];

// Compress state into a compact, URL-safe base64 string
const compressState = async (stateObj: any): Promise<string> => {
  try {
    const jsonStr = JSON.stringify(stateObj);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const compressedStream = (blob as any).stream().pipeThrough(new CompressionStream('gzip'));
    const response = new Response(compressedStream);
    const compressedBuffer = await response.arrayBuffer();
    
    // Convert ArrayBuffer to URL-safe base64
    const uint8 = new Uint8Array(compressedBuffer);
    let binary = '';
    for (let i = 0; i < uint8.length; i++) {
      binary += String.fromCharCode(uint8[i]);
    }
    const base64 = btoa(binary);
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch (error) {
    console.error("Compression error:", error);
    // Fallback to standard base64 if compression fails
    const jsonStr = JSON.stringify(stateObj);
    return btoa(encodeURIComponent(jsonStr)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
};

// Decompress state from a URL-safe base64 string
const decompressState = async (base64Str: string): Promise<any> => {
  try {
    // Restore base64 padding and characters
    let base64 = base64Str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    
    const blob = new Blob([bytes]);
    const decompressedStream = (blob as any).stream().pipeThrough(new DecompressionStream('gzip'));
    const response = new Response(decompressedStream);
    const jsonStr = await response.text();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Decompression error, trying fallback:", error);
    try {
      let base64 = base64Str.replace(/-/g, '+').replace(/_/g, '/');
      while (base64.length % 4) {
        base64 += '=';
      }
      const decoded = decodeURIComponent(atob(base64));
      return JSON.parse(decoded);
    } catch (fallbackError) {
      console.error("Fallback decompression error:", fallbackError);
      return null;
    }
  }
};

// Custom dot renderer to animate on hover/active week
const renderCustomDot = (activeContextWeek: string | null, color: string, radius = 4) => (props: any) => {
  const { cx, cy, payload } = props;
  if (!payload) return null;
  const isHovered = activeContextWeek === payload.name;
  if (isHovered) {
    return (
      <g key={`dot-${payload.name}-${cx}-${cy}`}>
        {/* Pulsing expanding ring */}
        <circle
          cx={cx}
          cy={cy}
          r={radius + 6}
          fill={color}
          fillOpacity={0.35}
          className="animate-ping"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
        {/* Subtle outer glow */}
        <circle
          cx={cx}
          cy={cy}
          r={radius + 3}
          fill={color}
          fillOpacity={0.2}
          className="animate-pulse"
        />
        {/* Core interactive dot */}
        <circle
          cx={cx}
          cy={cy}
          r={radius + 1.5}
          fill={color}
          stroke="#0f172a"
          strokeWidth={2}
        />
      </g>
    );
  }
  return (
    <circle
      key={`dot-${payload.name}-${cx}-${cy}`}
      cx={cx}
      cy={cy}
      r={radius}
      fill={color}
      stroke="#0f172a"
      strokeWidth={1}
    />
  );
};

// Custom activeDot renderer
const renderCustomActiveDot = (color: string, baseRadius = 6) => (props: any) => {
  const { cx, cy } = props;
  return (
    <g key={`activedot-${cx}-${cy}`}>
      {/* Radar ping effect */}
      <circle
        cx={cx}
        cy={cy}
        r={baseRadius + 8}
        fill={color}
        fillOpacity={0.4}
        className="animate-ping"
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      {/* Core solid active dot */}
      <circle
        cx={cx}
        cy={cy}
        r={baseRadius}
        fill={color}
        stroke="#ffffff"
        strokeWidth={2}
      />
    </g>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'strategy' | 'facebook' | 'google' | 'linkedin' | 'video' | 'retargeting' | 'testing' | 'execution'>('strategy');
  const [campaign, setCampaign] = useState<CampaignPackage>(defaultCampaign);
  
  // Custom Generation inputs
  const [targetAudience, setTargetAudience] = useState('HR Managers & Compliance Consultants');
  const [primaryPainPoint, setPrimaryPainPoint] = useState('High cost of legal reviews and wrongful dismissal claims');
  const [campaignGoal, setCampaignGoal] = useState('14-Day Free Trial Signups');
  const [customInstructions, setCustomInstructions] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Active sub-toggles for multi-version ads
  const [facebookAngle, setFacebookAngle] = useState<'problem' | 'benefit' | 'social' | 'urgency'>('problem');
  const [googleDisplayIndex, setGoogleDisplayIndex] = useState(0);
  const [linkedinSlideIndex, setLinkedinSlideIndex] = useState(0);
  const [videoScriptIndex, setVideoScriptIndex] = useState(0);

  // Simulated Inhouse Interactive Live Sandbox state (Interactive HR memo legal auditor widget)
  const [sandboxMemoText, setSandboxMemoText] = useState(
    "Hi Robert,\nThis is to inform you that we are letting you go immediately due to performance misalignment. You have been a distraction to our team and your team leads have expressed irritation regarding your constant disagreements. We are offering 1 week of severance, provided you sign the separation package today. Otherwise, we will block access immediately."
  );
  const [sandboxAnalysis, setSandboxAnalysis] = useState<Array<{ text: string, level: 'red' | 'amber' | 'green', explanation: string }>>([]);

  const [sandboxTab, setSandboxTab] = useState<'single' | 'heatmap'>('single');
  const [scannedPolicies, setScannedPolicies] = useState<ScannedFile[]>([]);
  const [selectedPolicyIndex, setSelectedPolicyIndex] = useState<number | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Checklists in Execution tab
  const [checkedPlanSteps, setCheckedPlanSteps] = useState<Record<number, boolean>>({});

  // Display mode state for Recharts optimization trends chart
  const [trendDisplayMode, setTrendDisplayMode] = useState<'both' | 'ctr' | 'cpc'>('both');
  const [selectedInflectionPoint, setSelectedInflectionPoint] = useState<string | null>(null);
  const [clickedInflectionPoint, setClickedInflectionPoint] = useState<string | null>(null);
  const [showHistoricalOverlay, setShowHistoricalOverlay] = useState<boolean>(false);
  const [showMovingAverage, setShowMovingAverage] = useState<boolean>(false);
  const [showVolatilityWarnings, setShowVolatilityWarnings] = useState<boolean>(true);
  const [showTrendlines, setShowTrendlines] = useState<boolean>(true);
  const [activeContextWeek, setActiveContextWeek] = useState<string | null>(null);
  const [clickedContextWeek, setClickedContextWeek] = useState<string | null>(null);
  const [hoveredWeek, setHoveredWeek] = useState<string | null>(null);
  const [historicalDuration, setHistoricalDuration] = useState<'6w' | '12w' | 'ytd'>('6w');
  const [brushResetKey, setBrushResetKey] = useState<number>(0);
  const [useSavitzkyGolay, setUseSavitzkyGolay] = useState<boolean>(false);

  // Map of data coordinates per week for exact programmatic highlights on hover
  const weekCoordinates: Record<string, { ctr: number; cpc: number }> = {
    'Week 1': { ctr: 1.20, cpc: 5.80 },
    'Week 2': { ctr: 1.55, cpc: 5.10 },
    'Week 3': { ctr: 1.95, cpc: 4.40 },
    'Week 4': { ctr: 2.30, cpc: 3.90 },
    'Week 5': { ctr: 2.75, cpc: 3.65 },
    'Week 6': { ctr: 3.20, cpc: 3.30 },
    'Week 7': { ctr: 3.40, cpc: 3.15 },
    'Week 8': { ctr: 3.65, cpc: 2.95 },
    'Week 9': { ctr: 3.80, cpc: 2.85 },
    'Week 10': { ctr: 4.05, cpc: 2.70 },
    'Week 11': { ctr: 4.15, cpc: 2.65 },
    'Week 12': { ctr: 4.30, cpc: 2.55 },
    'Jan 2026': { ctr: 0.85, cpc: 6.50 },
    'Feb 2026': { ctr: 1.30, cpc: 5.40 },
    'Mar 2026': { ctr: 1.85, cpc: 4.60 },
    'Apr 2026': { ctr: 2.40, cpc: 3.85 },
    'May 2026': { ctr: 3.05, cpc: 3.40 },
    'Jun 2026': { ctr: 3.60, cpc: 3.10 },
  };

  // Export 6-week projection trend data as CSV
  const handleExportChartData = () => {
    const data = [
      { name: 'Week 1', CTR: 1.20, CPC: 5.80, prevCTR: 0.95, prevCPC: 6.20, maCTR: 1.20, maCPC: 5.80 },
      { name: 'Week 2', CTR: 1.55, CPC: 5.10, prevCTR: 1.05, prevCPC: 5.95, maCTR: 1.38, maCPC: 5.45 },
      { name: 'Week 3', CTR: 1.95, CPC: 4.40, prevCTR: 1.15, prevCPC: 5.80, maCTR: 1.75, maCPC: 4.75 },
      { name: 'Week 4', CTR: 2.30, CPC: 3.90, prevCTR: 1.25, prevCPC: 5.65, maCTR: 2.13, maCPC: 4.15 },
      { name: 'Week 5', CTR: 2.75, CPC: 3.65, prevCTR: 1.30, prevCPC: 5.50, maCTR: 2.53, maCPC: 3.78 },
      { name: 'Week 6', CTR: 3.20, CPC: 3.30, prevCTR: 1.40, prevCPC: 5.40, maCTR: 2.98, maCPC: 3.48 },
    ];

    let headers = ['Week'];
    if (trendDisplayMode === 'both' || trendDisplayMode === 'ctr') {
      headers.push('CTR (%)');
      if (showHistoricalOverlay) headers.push('Benchmark CTR (%)');
      if (showMovingAverage) headers.push('CTR 2-Week SMA (%)');
    }
    if (trendDisplayMode === 'both' || trendDisplayMode === 'cpc') {
      headers.push('CPC ($)');
      if (showHistoricalOverlay) headers.push('Benchmark CPC ($)');
      if (showMovingAverage) headers.push('CPC 2-Week SMA ($)');
    }

    const csvRows = data.map(row => {
      const line = [row.name];
      if (trendDisplayMode === 'both' || trendDisplayMode === 'ctr') {
        line.push(row.CTR.toFixed(2));
        if (showHistoricalOverlay) line.push(row.prevCTR.toFixed(2));
        if (showMovingAverage) line.push(row.maCTR.toFixed(2));
      }
      if (trendDisplayMode === 'both' || trendDisplayMode === 'cpc') {
        line.push(row.CPC.toFixed(2));
        if (showHistoricalOverlay) line.push(row.prevCPC.toFixed(2));
        if (showMovingAverage) line.push(row.maCPC.toFixed(2));
      }
      return line.join(',');
    });

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...csvRows].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `campaign_trends_${trendDisplayMode}${showHistoricalOverlay ? '_with_benchmark' : ''}${showMovingAverage ? '_with_sma' : ''}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Rotate loading phrases beautifully when generating
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingPhrases.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);
  
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [sharing, setSharing] = useState(false);

  // Decode URL state on mount or restore from localStorage
  useEffect(() => {
    const parseUrlAndState = async () => {
      let loadedFromUrl = false;
      try {
        const hash = window.location.hash;
        if (hash && hash.startsWith('#state=')) {
          const base64State = hash.substring('#state='.length);
          if (base64State) {
            const decoded = await decompressState(base64State);
            if (decoded) {
              if (decoded.campaign) setCampaign(decoded.campaign);
              if (decoded.targetAudience) setTargetAudience(decoded.targetAudience);
              if (decoded.primaryPainPoint) setPrimaryPainPoint(decoded.primaryPainPoint);
              if (decoded.campaignGoal) setCampaignGoal(decoded.campaignGoal);
              if (decoded.customInstructions) setCustomInstructions(decoded.customInstructions);
              if (decoded.activeTab) setActiveTab(decoded.activeTab);
              if (decoded.sandboxMemoText !== undefined) setSandboxMemoText(decoded.sandboxMemoText);
              if (decoded.scannedPolicies !== undefined) setScannedPolicies(decoded.scannedPolicies);
              if (decoded.checkedPlanSteps !== undefined) setCheckedPlanSteps(decoded.checkedPlanSteps);
              showToast("Loaded shared campaign progress successfully!");
              loadedFromUrl = true;
              
              // Clear hash from URL to keep it clean
              window.history.replaceState(null, "", window.location.pathname + window.location.search);
            }
          }
        }
      } catch (err) {
        console.error("Failed to parse shared state from URL:", err);
      }

      if (!loadedFromUrl) {
        try {
          const savedStateStr = localStorage.getItem('inhouse_campaign_state');
          if (savedStateStr) {
            const decoded = JSON.parse(savedStateStr);
            if (decoded) {
              if (decoded.campaign) setCampaign(decoded.campaign);
              if (decoded.targetAudience) setTargetAudience(decoded.targetAudience);
              if (decoded.primaryPainPoint) setPrimaryPainPoint(decoded.primaryPainPoint);
              if (decoded.campaignGoal) setCampaignGoal(decoded.campaignGoal);
              if (decoded.customInstructions) setCustomInstructions(decoded.customInstructions);
              if (decoded.activeTab) setActiveTab(decoded.activeTab);
              if (decoded.sandboxMemoText !== undefined) setSandboxMemoText(decoded.sandboxMemoText);
              if (decoded.scannedPolicies !== undefined) setScannedPolicies(decoded.scannedPolicies);
              if (decoded.checkedPlanSteps !== undefined) setCheckedPlanSteps(decoded.checkedPlanSteps);
              showToast("Restored your unsaved changes from previous session.");
            }
          }
        } catch (err) {
          console.error("Failed to load state from localStorage:", err);
        }
      }
    };
    
    parseUrlAndState();
  }, []);

  // Auto-save state to localStorage on changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        const stateToSave = {
          campaign,
          targetAudience,
          primaryPainPoint,
          campaignGoal,
          customInstructions,
          sandboxMemoText,
          scannedPolicies,
          checkedPlanSteps,
          activeTab
        };
        localStorage.setItem('inhouse_campaign_state', JSON.stringify(stateToSave));
      } catch (err) {
        console.error("Failed to auto-save state to localStorage:", err);
      }
    }, 800);

    return () => clearTimeout(timeoutId);
  }, [
    campaign,
    targetAudience,
    primaryPainPoint,
    campaignGoal,
    customInstructions,
    sandboxMemoText,
    scannedPolicies,
    checkedPlanSteps,
    activeTab
  ]);

  const handleShareCampaign = async () => {
    setSharing(true);
    try {
      const stateToShare = {
        campaign,
        targetAudience,
        primaryPainPoint,
        campaignGoal,
        customInstructions,
        activeTab,
        sandboxMemoText,
        scannedPolicies,
        checkedPlanSteps
      };
      
      const compressed = await compressState(stateToShare);
      const shareUrl = `${window.location.origin}${window.location.pathname}#state=${compressed}`;
      
      setShareLink(shareUrl);
      
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Shareable link copied to clipboard!");
      } catch (clipboardErr) {
        console.warn("Could not copy automatically, showing link manually.", clipboardErr);
        showToast("Link generated! Please copy it manually.");
      }
    } catch (err) {
      console.error("Failed to generate share link:", err);
      showToast("Error generating shareable link.");
    } finally {
      setSharing(false);
    }
  };

  // Run initial sandbox memo scan
  useEffect(() => {
    handleMemoScan();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopy = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(identifier);
    showToast("Ad copy copied to clipboard!");
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Live Auditing Spellchecker Simulation
  const handleMemoScan = () => {
    // Basic compliance check simulation
    const findings: typeof sandboxAnalysis = [];
    
    if (sandboxMemoText.toLowerCase().includes("letting you go immediately") || sandboxMemoText.toLowerCase().includes("immediately")) {
      findings.push({
        text: "letting you go immediately",
        level: 'red',
        explanation: "Immediate termination without pre-established written performance plans triggers wrongful termination suits. Suggest 'separation effective [Date] after standard review processes.'"
      });
    }
    
    if (sandboxMemoText.toLowerCase().includes("distraction") || sandboxMemoText.toLowerCase().includes("irritation")) {
      findings.push({
        text: "distraction to our team / irritation",
        level: 'red',
        explanation: "Subjective emotional phrasing like 'distraction' or 'irritation' can easily be cited as evidence of personal bias or retaliation. Stick exclusively to objective, documented metrics."
      });
    }

    if (sandboxMemoText.toLowerCase().includes("sign the separation package today") || sandboxMemoText.toLowerCase().includes("today")) {
      findings.push({
        text: "sign ... today",
        level: 'amber',
        explanation: "Forcing signature under immediate duress violates federally mandated consideration periods (e.g., OWBPA requires 21 days for employees over 44 to review severance agreements)."
      });
    }

    if (sandboxMemoText.toLowerCase().includes("block access")) {
      findings.push({
        text: "block access immediately",
        level: 'amber',
        explanation: "Hostile IT blocking wording can contribute to emotional distress or hostile retaliation claims. Soften protocol descriptors."
      });
    }

    if (findings.length === 0) {
      findings.push({
        text: "Ironclad Copy Safeguarded",
        level: 'green',
        explanation: "No major legal landmines or high-risk terminology found. This communication is objective, factual, and compliant."
      });
    }

    setSandboxAnalysis(findings);
  };

  const calculateComplianceStats = () => {
    const redCount = sandboxAnalysis.filter(item => item.level === 'red').length;
    const amberCount = sandboxAnalysis.filter(item => item.level === 'amber').length;
    
    let score = 100;
    if (redCount > 0 || amberCount > 0) {
      score = Math.max(0, 100 - (redCount * 35 + amberCount * 15));
    }
    
    let status = "Secure";
    let statusColor = "text-emerald-400";
    let bgColor = "bg-emerald-500/10 border-emerald-500/20";
    let barColor = "bg-emerald-500";
    let description = "Excellent! No legally risky phrasing detected.";

    if (score < 40) {
      status = "Severe Exposure";
      statusColor = "text-red-500";
      bgColor = "bg-red-500/10 border-red-500/20";
      barColor = "bg-red-500";
      description = "Critical compliance alerts. Risk of immediate litigation.";
    } else if (score < 70) {
      status = "High Risk";
      statusColor = "text-orange-500";
      bgColor = "bg-orange-500/10 border-orange-500/20";
      barColor = "bg-orange-500";
      description = "Multiple problematic statements. Standard legal vetting required.";
    } else if (score < 90) {
      status = "Moderate Risk";
      statusColor = "text-amber-400";
      bgColor = "bg-amber-500/10 border-amber-500/20";
      barColor = "bg-amber-400";
      description = "Minor issues flagged. Consider minor revisions to ensure compliance.";
    } else if (score < 100) {
      status = "Low Risk";
      statusColor = "text-yellow-300";
      bgColor = "bg-yellow-500/10 border-yellow-500/20";
      barColor = "bg-yellow-300";
      description = "Very clean. Only minor suggestions for absolute safety.";
    }

    return { score, status, statusColor, bgColor, barColor, description, redCount, amberCount };
  };

  const handleFilesAdded = (files: FileList | File[]) => {
    const promises = Array.from(files).map(file => {
      return new Promise<ScannedFile>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = e.target?.result as string || '';
          const scanned = scanPolicyText(file.name, text);
          resolve(scanned);
        };
        reader.readAsText(file);
      });
    });

    Promise.all(promises).then(newScans => {
      setScannedPolicies(prev => {
        const updated = [...prev];
        newScans.forEach(ns => {
          const idx = updated.findIndex(u => u.name === ns.name);
          if (idx !== -1) {
            updated[idx] = ns;
          } else {
            updated.push(ns);
          }
        });
        
        if (updated.length > 0) {
          const firstAddedIndex = updated.findIndex(u => u.name === newScans[0].name);
          setSelectedPolicyIndex(firstAddedIndex !== -1 ? firstAddedIndex : 0);
        }
        return updated;
      });
      showToast(`Scanned ${newScans.length} policy document(s).`);
    }).catch(err => {
      console.error(err);
      showToast("Error reading documents");
    });
  };

  // Submit inputs to back-end for real-time generative update
  const generateCampaign = async () => {
    setLoading(true);
    setLoadingStep(0);
    try {
      const response = await fetch('/api/campaign/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetAudience,
          primaryPainPoint,
          campaignGoal,
          customInstructions
        })
      });
      const data = await response.json();
      if (data.success) {
        setCampaign(data.campaign);
        setFacebookAngle('problem');
        setLinkedinSlideIndex(0);
        setGoogleDisplayIndex(0);
        setVideoScriptIndex(0);
        showToast("AI Campaign Package updated successfully!");
      } else {
        throw new Error(data.error || "Generation error");
      }
    } catch (err: any) {
      console.error(err);
      // Beautiful warning alerts
      alert(`Could not generate custom campaign. Server response: ${err.message || 'Is your GEMINI_API_KEY set?'}. \n\nContinuing with high-fidelity pre-populated local defaults! Feel free to edit individual texts directly in the mockups.`);
    } finally {
      setLoading(false);
    }
  };

  // Direct mockup text editing (allowing high-fidelity changes inline!)
  const updateCreativeField = (path: string[], val: any) => {
    const updated = { ...campaign } as any;
    
    // Safety path traversal
    let current = updated;
    for (let i = 0; i < path.length - 1; i++) {
      current = current[path[i]];
    }
    current[path[path.length - 1]] = val;
    setCampaign(updated);
  };

  // Quick reset to original pristine data
  const handleReset = () => {
    setCampaign(defaultCampaign);
    setTargetAudience('HR Managers & Compliance Consultants');
    setPrimaryPainPoint('High cost of legal reviews and wrongful dismissal claims');
    setCampaignGoal('14-Day Free Trial Signups');
    setCustomInstructions('');
    setSandboxMemoText(
      "Hi Robert,\nThis is to inform you that we are letting you go immediately due to performance misalignment. You have been a distraction to our team and your team leads have expressed irritation regarding your constant disagreements. We are offering 1 week of severance, provided you sign the separation package today. Otherwise, we will block access immediately."
    );
    setScannedPolicies([]);
    setCheckedPlanSteps({});
    setActiveTab('strategy');
    localStorage.removeItem('inhouse_campaign_state');
    showToast("Restored default high-converting template and cleared cache.");
  };

  // Downloads formatted exports for actual campaigns!
  const downloadCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Choose platform export
    if (activeTab === 'facebook') {
      csvContent += "Ad Angle,Campaign Objective,Ad Set Name,Ad Name,Headline,Primary Text,Link URL,Call To Action\n";
      const fb = campaign.facebookInstagram;
      csvContent += `"Problem Focused","CONVERSIONS","HR Decision Makers","Inhouse - Problem Ad","${fb.problemFocused.headline.replace(/"/g, '""')}","${fb.problemFocused.primaryText.replace(/"/g, '""')}","https://inhouse.ai/trial","${fb.problemFocused.cta}"\n`;
      csvContent += `"Benefit Focused","CONVERSIONS","HR Decision Makers","Inhouse - Benefit Ad","${fb.benefitFocused.headline.replace(/"/g, '""')}","${fb.benefitFocused.primaryText.replace(/"/g, '""')}","https://inhouse.ai/trial","${fb.benefitFocused.cta}"\n`;
      csvContent += `"Social Proof","CONVERSIONS","HR Decision Makers","Inhouse - Social Ad","${fb.socialProof.headline.replace(/"/g, '""')}","${fb.socialProof.primaryText.replace(/"/g, '""')}","https://inhouse.ai/trial","${fb.socialProof.cta}"\n`;
      csvContent += `"Urgency Angle","CONVERSIONS","HR Decision Makers","Inhouse - Urgency Ad","${fb.urgency.headline.replace(/"/g, '""')}","${fb.urgency.primaryText.replace(/"/g, '""')}","https://inhouse.ai/trial","${fb.urgency.cta}"\n`;
    } else if (activeTab === 'google') {
      csvContent += "Campaign,Ad Group,Headline 1,Headline 2,Headline 3,Description 1,Description 2,Keywords\n";
      const google = campaign.googleAds.search;
      const kw = google.keywords.join("; ");
      csvContent += `"Inhouse Search","Compliance Ads","${google.headlines[0] || ''}","${google.headlines[1] || ''}","${google.headlines[2] || ''}","${google.descriptions[0] || ''}","${google.descriptions[1] || ''}","${kw}"\n`;
    } else {
      // General Export
      csvContent += "Platform,Headline,Ad Text,CTA,Creative Concept\n";
      csvContent += `"Facebook (Benefit)","${campaign.facebookInstagram.benefitFocused.headline.replace(/"/g, '""')}","${campaign.facebookInstagram.benefitFocused.primaryText.replace(/"/g, '""')}","${campaign.facebookInstagram.benefitFocused.cta}","${campaign.facebookInstagram.benefitFocused.imagePrompt.replace(/"/g, '""')}"\n`;
      csvContent += `"LinkedIn (Single)","${campaign.linkedIn.singleImage.headline.replace(/"/g, '""')}","${campaign.linkedIn.singleImage.primaryText.replace(/"/g, '""')}","${campaign.linkedIn.singleImage.cta}","${campaign.linkedIn.singleImage.imagePrompt.replace(/"/g, '""')}"\n`;
      csvContent += `"Retargeting Visitors","${campaign.retargeting.abandonedVisitors.headline.replace(/"/g, '""')}","${campaign.retargeting.abandonedVisitors.primaryText.replace(/"/g, '""')}","${campaign.retargeting.abandonedVisitors.cta}","${campaign.retargeting.abandonedVisitors.imagePrompt.replace(/"/g, '""')}"\n`;
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `inhouse_${activeTab}_ad_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Downloaded ads manager CSV upload spreadsheet.");
  };

  const downloadMarkdown = () => {
    let md = `# INHOUSE AD CAMPAIGN PACKAGE\n\n`;
    md += `## VALUE PROPOSITION\n${campaign.valueProposition}\n\n`;
    
    md += `## AUDIENCE TARGETING STRATEGY\n`;
    md += `### Demographics\n` + campaign.audienceTargeting.demographics.map(d => `- ${d}`).join('\n') + `\n\n`;
    md += `### Interests\n` + campaign.audienceTargeting.interests.map(i => `- ${i}`).join('\n') + `\n\n`;
    md += `### Exclusions\n` + campaign.audienceTargeting.exclusions.map(e => `- ${e}`).join('\n') + `\n\n`;
    
    md += `## FACEBOOK & INSTAGRAM ADS\n`;
    Object.entries(campaign.facebookInstagram).forEach(([key, ad]: [string, any]) => {
      md += `### ${key.toUpperCase()} ANGLE\n`;
      md += `**Headline:** ${ad.headline}\n`;
      md += `**Primary Text:** ${ad.primaryText}\n`;
      md += `**CTA:** ${ad.cta}\n`;
      md += `**Image Prompt:** ${ad.imagePrompt}\n\n`;
    });

    md += `## GOOGLE ADS\n`;
    md += `### Headlines\n` + campaign.googleAds.search.headlines.map(h => `- ${h}`).join('\n') + `\n`;
    md += `### Descriptions\n` + campaign.googleAds.search.descriptions.map(d => `- ${d}`).join('\n') + `\n`;
    md += `### Keywords\n` + campaign.googleAds.search.keywords.map(k => `- ${k}`).join('\n') + `\n\n`;

    md += `## LINKEDIN ADS\n`;
    md += `### Single Image Ad\n`;
    md += `**Headline:** ${campaign.linkedIn.singleImage.headline}\n`;
    md += `**Primary Text:** ${campaign.linkedIn.singleImage.primaryText}\n`;
    md += `**CTA:** ${campaign.linkedIn.singleImage.cta}\n\n`;

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inhouse_ad_package.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast("Downloaded Markdown document brief.");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white" id="main-container">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-indigo-600 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 z-50 border border-indigo-400 animate-bounce" id="toast-notif">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Share Link Modal Overlay */}
      {shareLink && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" id="share-link-modal">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-indigo-400" />
              Share Campaign Progress
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Anyone with this link can view your current custom legal HR copy modifications, targets, and strategic KPIs in their browser.
            </p>
            
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg p-2 mb-4">
              <input
                type="text"
                readOnly
                value={shareLink}
                className="bg-transparent border-0 text-slate-300 text-xs flex-1 outline-none px-2 font-mono selection:bg-indigo-600/50"
                onClick={(e) => (e.target as HTMLInputElement).select()}
                id="share-link-input"
              />
              <button
                onClick={() => {
                  navigator.clipboard.writeText(shareLink || '');
                  showToast("Link copied to clipboard!");
                }}
                className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition cursor-pointer"
                id="share-copy-btn"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy
              </button>
            </div>
            
            <div className="flex justify-end">
              <button
                onClick={() => setShareLink(null)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition cursor-pointer"
                id="share-close-btn"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Bar */}
      <header className="border-b border-indigo-500/30 bg-slate-900/75 backdrop-blur-lg sticky top-0 z-40 py-4 px-6 flex flex-wrap items-center justify-between gap-4" id="header-bar">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl text-white shadow-xl shadow-indigo-500/40 border border-indigo-400/30 transform hover:scale-110 transition-all flex items-center justify-center">
            <Scale className="w-9 h-9" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              Inhouse <span className="text-indigo-400 text-xs font-mono bg-slate-800 px-2 py-0.5 rounded border border-slate-700">Legal spellchecker ad suite</span>
            </h1>
            <p className="text-xs text-slate-400">Automated legal HR landmine warnings ad deployment brief</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
            id="reset-btn"
          >
            Reset Template
          </button>
          <button
            onClick={downloadMarkdown}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 bg-indigo-950/40 border border-indigo-900/60 rounded-lg transition"
            id="export-md-btn"
          >
            <FileDown className="w-3.5 h-3.5" />
            Export Brief (.md)
          </button>
          <button
            onClick={handleShareCampaign}
            disabled={sharing}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-amber-400 hover:text-amber-300 bg-amber-950/40 border border-amber-900/60 rounded-lg transition cursor-pointer"
            id="share-campaign-btn"
            title="Generate a custom shareable URL containing your edits and custom options"
          >
            <Share2 className="w-3.5 h-3.5" />
            {sharing ? "Encoding..." : "Share Progress"}
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 overflow-hidden" id="workspace-layout">
        
        {/* Left Input Sidebar Panel (4 columns) */}
        <section className="lg:col-span-4 flex flex-col gap-6" id="sidebar-inputs">
          
          {/* AI Generator Control Card */}
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 shadow-xl" id="ai-generator-card">
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <h2 className="font-bold text-base text-white">Generate Custom Campaign</h2>
              </div>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20" title="Changes are automatically saved to your browser cache">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Auto-saved</span>
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Target HR Audience Focus</label>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <button
                    onClick={() => setTargetAudience("VP of HR & CPOs")}
                    className={`px-2 py-1.5 text-xs rounded border text-left transition ${targetAudience === "VP of HR & CPOs" ? "bg-indigo-600/20 border-indigo-500 text-indigo-300" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`}
                  >
                    💼 Enterprise VPs & CPOs
                  </button>
                  <button
                    onClick={() => setTargetAudience("Compliance Consultants")}
                    className={`px-2 py-1.5 text-xs rounded border text-left transition ${targetAudience === "Compliance Consultants" ? "bg-indigo-600/20 border-indigo-500 text-indigo-300" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`}
                  >
                    ⚖️ HR Compliance Officers
                  </button>
                </div>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  placeholder="Or write custom audience..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Key Legal Pain Point</label>
                <div className="grid grid-cols-1 gap-2 mb-2">
                  <button
                    onClick={() => setPrimaryPainPoint("Wrongful termination lawsuits & severance legal mistakes")}
                    className={`px-3 py-1.5 text-xs rounded border text-left transition ${primaryPainPoint.includes("termination") ? "bg-indigo-600/20 border-indigo-500 text-indigo-300" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`}
                  >
                    🛑 Wrongful Termination Litigation
                  </button>
                  <button
                    onClick={() => setPrimaryPainPoint("High costs of attorney legal reviews for routine documents")}
                    className={`px-3 py-1.5 text-xs rounded border text-left transition ${primaryPainPoint.includes("hourly") || primaryPainPoint.includes("routine") ? "bg-indigo-600/20 border-indigo-500 text-indigo-300" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`}
                  >
                    💵 Staggering HR Legal Counsel Fees
                  </button>
                </div>
                <input
                  type="text"
                  value={primaryPainPoint}
                  onChange={(e) => setPrimaryPainPoint(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  placeholder="Or highlight another custom risk..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Primary Conversion Goal</label>
                <input
                  type="text"
                  value={campaignGoal}
                  onChange={(e) => setCampaignGoal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  placeholder="e.g., Free 14-day trial signup"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Special Campaign Directions (AI Copywriter)</label>
                <textarea
                  value={customInstructions}
                  onChange={(e) => setCustomInstructions(e.target.value)}
                  className="w-full h-18 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
                  placeholder="e.g. Focus on Workday/BambooHR integration, include a formal legal citation, or highlight state-specific changes..."
                />
              </div>

              <button
                onClick={generateCampaign}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-medium rounded-lg text-sm transition shadow-lg shadow-indigo-600/10"
                id="generate-campaign-btn"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-indigo-200" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>Generate Ad Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Loader Card (Shows detailed state while waiting) */}
          {loading && (
            <div className="bg-slate-900 border border-amber-500/40 rounded-xl p-5 shadow-xl animate-pulse" id="loading-details">
              <div className="flex items-center gap-3 text-amber-400 mb-3">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="font-bold text-sm">Legal Spellchecker AI Working</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                {loadingPhrases[loadingStep]}
              </p>
              <div className="w-full bg-slate-950 rounded-full h-1.5 mt-4 overflow-hidden">
                <div 
                  className="bg-amber-500 h-1.5 rounded-full transition-all duration-500" 
                  style={{ width: `${((loadingStep + 1) / loadingPhrases.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Inhouse Sandbox Simulator Card */}
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 shadow-xl flex-1 flex flex-col" id="sandbox-simulator">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <h3 className="font-bold text-sm text-white">Live Legal Landmine Checker</h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded">Interactive Sandbox</span>
            </div>
            
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Experience the core product "Inhouse" yourself. Paste individual memos or upload multiple files to test our compliance engine.
            </p>

            {/* Live Checker & Policy Set Heatmap Tabs */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-850 mb-4" id="sandbox-tabs-nav">
              <button
                onClick={() => setSandboxTab('single')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  sandboxTab === 'single'
                    ? 'bg-emerald-600/95 text-white shadow shadow-emerald-950/60 font-extrabold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                id="tab-single-scan"
              >
                <FileText className="w-3.5 h-3.5" />
                Single Memo Scan
              </button>
              <button
                onClick={() => {
                  setSandboxTab('heatmap');
                  if (scannedPolicies.length === 0) {
                    const parsed = samplePolicies.map(p => scanPolicyText(p.name, p.text));
                    setScannedPolicies(parsed);
                    setSelectedPolicyIndex(0);
                  }
                }}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  sandboxTab === 'heatmap'
                    ? 'bg-indigo-600/95 text-white shadow shadow-indigo-950/60 font-extrabold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                id="tab-multi-policy-heatmap"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                HR Policy Heatmap
              </button>
            </div>

            {sandboxTab === 'single' ? (
              <>
                <div className="flex-1 flex flex-col gap-3">
                  <textarea
                    value={sandboxMemoText}
                    onChange={(e) => setSandboxMemoText(e.target.value)}
                    className="flex-1 min-h-[120px] w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    placeholder="Paste severance letter, termination memo, or performance warning here..."
                  />
                  <button
                    onClick={handleMemoScan}
                    className="w-full py-1.5 px-3 bg-emerald-700/80 hover:bg-emerald-600 text-white text-xs font-semibold rounded-md transition"
                    id="scan-sandbox-btn"
                  >
                    Scan for Landmines
                  </button>
                </div>

                {/* Compliance Score Meter */}
                {(() => {
                  const { score, status, statusColor, bgColor, description } = calculateComplianceStats();
                  return (
                    <div className={`mt-4 p-3.5 rounded-xl border ${bgColor} transition-all duration-300 flex flex-col gap-2.5`} id="compliance-meter-panel">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5 text-indigo-400" />
                          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Document Risk Assessment</span>
                        </div>
                        <span className={`text-xs font-black font-mono px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 ${statusColor}`}>
                          {status}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        {/* Ring score */}
                        <div className="relative w-14 h-14 shrink-0" id="compliance-score-ring">
                          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                            <path
                              className="text-slate-850 stroke-current"
                              strokeWidth="3.5"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <motion.path
                              className={`${statusColor} stroke-current`}
                              strokeDasharray={`${score}, 100`}
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              fill="none"
                              initial={{ strokeDasharray: "0, 100" }}
                              animate={{ strokeDasharray: `${score}, 100` }}
                              transition={{ duration: 0.6, ease: "easeOut" }}
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-xs font-extrabold font-mono text-white leading-none">{score}%</span>
                            <span className="text-[6px] uppercase tracking-wider text-slate-400 font-bold mt-0.5">Score</span>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-1">
                            <span className="text-sm font-bold text-slate-100">Compliance score is </span>
                            <span className={`text-sm font-extrabold font-mono ${statusColor}`}>{score}%</span>
                          </div>
                          <p className="text-[11px] text-slate-300 leading-normal font-sans mt-0.5">
                            {description}
                          </p>
                        </div>
                      </div>

                      {/* Horizontal visual risk spectrum bar */}
                      <div className="mt-1">
                        <div className="flex justify-between text-[8px] font-mono text-slate-500 mb-1">
                          <span>HIGH RISK</span>
                          <span>MODERATE</span>
                          <span>SECURE</span>
                        </div>
                        <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-850 relative overflow-hidden">
                          {/* Color background tracks */}
                          <div className="absolute inset-y-0 left-0 w-1/3 bg-red-600/20" />
                          <div className="absolute inset-y-0 left-1/3 w-1/3 bg-amber-500/20" />
                          <div className="absolute inset-y-0 right-0 w-1/3 bg-emerald-500/20" />
                          
                          {/* Dynamic cursor/indicator needle */}
                          <motion.div 
                            className={`absolute top-0 bottom-0 w-1.5 -ml-0.75 rounded-full shadow-md bg-white border border-slate-950`}
                            style={{ left: `${score}%` }}
                            layout
                            transition={{ type: "spring", stiffness: 80, damping: 15 }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Simulated Spellcheck Alert Panel */}
                <div className="mt-4 space-y-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800 max-h-[180px] overflow-y-auto" id="sandbox-results">
                  <h4 className="text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1">Audit Results</h4>
                  {sandboxAnalysis.map((item, idx) => (
                    <div key={idx} className="text-xs border-b border-slate-900/60 last:border-0 pb-1.5 mb-1.5">
                      <div className="flex items-center gap-1.5 font-bold mb-1">
                        <span className={`w-2 h-2 rounded-full ${item.level === 'red' ? 'bg-red-500' : item.level === 'amber' ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                        <span className={item.level === 'red' ? 'text-red-400 line-through' : item.level === 'amber' ? 'text-amber-300' : 'text-emerald-400'}>
                          "{item.text}"
                        </span>
                        <span className="text-[9px] px-1 bg-slate-900 text-slate-400 rounded uppercase tracking-wider">{item.level} flag</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{item.explanation}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col gap-3" id="multi-policy-heatmap-dashboard">
                {/* Drag & Drop Upload Zone */}
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                  onDragLeave={() => setIsDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragOver(false);
                    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                      handleFilesAdded(e.dataTransfer.files);
                    }
                  }}
                  className={`border-2 border-dashed rounded-xl p-4 text-center transition-all ${
                    isDragOver
                      ? 'border-indigo-500 bg-indigo-500/10'
                      : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
                  id="policy-drag-drop-zone"
                >
                  <input
                    type="file"
                    multiple
                    accept=".txt,.md,.doc,.docx"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        handleFilesAdded(e.target.files);
                      }
                    }}
                    className="hidden"
                    id="multi-policy-upload"
                  />
                  <label htmlFor="multi-policy-upload" className="cursor-pointer flex flex-col items-center gap-2">
                    <UploadCloud className="w-8 h-8 text-indigo-400" />
                    <div>
                      <span className="text-xs font-bold text-slate-200 block">Drag & drop multiple policy TXT files here</span>
                      <span className="text-[10px] text-slate-500">or click to browse from device</span>
                    </div>
                  </label>
                </div>

                {/* Quick Actions Bar */}
                <div className="flex items-center justify-between gap-2 mt-1">
                  <button
                    onClick={() => {
                      const parsed = samplePolicies.map(p => scanPolicyText(p.name, p.text));
                      setScannedPolicies(parsed);
                      setSelectedPolicyIndex(0);
                      showToast("Loaded HR policy suite sample set.");
                    }}
                    className="px-2.5 py-1 text-[10px] font-mono font-medium text-indigo-400 bg-indigo-950/40 border border-indigo-900/50 hover:bg-indigo-900/30 rounded transition cursor-pointer"
                  >
                    + Load Standard Sample Suite
                  </button>
                  {scannedPolicies.length > 0 && (
                    <button
                      onClick={() => {
                        setScannedPolicies([]);
                        setSelectedPolicyIndex(null);
                        showToast("Cleared policy suite.");
                      }}
                      className="px-2.5 py-1 text-[10px] font-mono font-medium text-red-400 hover:text-red-300 bg-red-950/20 border border-red-900/30 hover:bg-red-900/30 rounded transition cursor-pointer"
                    >
                      Clear Policy Set
                    </button>
                  )}
                </div>

                {/* Suite Indicators & Summary */}
                {scannedPolicies.length > 0 && (() => {
                  const avgScore = Math.round(scannedPolicies.reduce((acc, p) => acc + p.score, 0) / scannedPolicies.length);
                  const totalReds = scannedPolicies.reduce((acc, p) => acc + p.findings.filter(f => f.level === 'red' && f.text !== 'Fully Compliant').length, 0);
                  const totalAmbers = scannedPolicies.reduce((acc, p) => acc + p.findings.filter(f => f.level === 'amber').length, 0);

                  return (
                    <div className="bg-slate-950 border border-slate-850 rounded-lg p-3 text-xs" id="suite-summary-stats">
                      <div className="flex items-center justify-between font-mono mb-2">
                        <span className="text-slate-400 font-bold text-[10px] uppercase">Policy Set Summary</span>
                        <span className={`font-black font-mono text-[11px] ${
                          avgScore < 50 ? 'text-red-500' : avgScore < 80 ? 'text-amber-400' : 'text-emerald-400'
                        }`}>
                          {avgScore < 50 ? 'Severe Risk' : avgScore < 80 ? 'Attention Required' : 'Highly Compliant'}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-slate-900/80 p-1.5 rounded border border-slate-850/60">
                          <span className="block text-[8px] font-bold text-slate-500 uppercase">Avg Score</span>
                          <span className={`text-sm font-extrabold font-mono ${
                            avgScore < 50 ? 'text-red-400' : avgScore < 80 ? 'text-amber-300' : 'text-emerald-400'
                          }`}>{avgScore}%</span>
                        </div>
                        <div className="bg-slate-900/80 p-1.5 rounded border border-slate-850/60">
                          <span className="block text-[8px] font-bold text-slate-500 uppercase">Red Alerts</span>
                          <span className="text-sm font-extrabold font-mono text-red-500">{totalReds}</span>
                        </div>
                        <div className="bg-slate-900/80 p-1.5 rounded border border-slate-850/60">
                          <span className="block text-[8px] font-bold text-slate-500 uppercase">Amber Flags</span>
                          <span className="text-sm font-extrabold font-mono text-amber-400">{totalAmbers}</span>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Heatmap Matrix Table Grid */}
                {scannedPolicies.length > 0 ? (
                  <>
                    <div className="overflow-x-auto border border-slate-850 rounded-xl bg-slate-950/60" id="heatmap-matrix-wrapper">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-850 bg-slate-950 text-[9px] font-mono uppercase text-slate-400">
                            <th className="p-2.5 font-bold">Policy Name</th>
                            <th className="p-2.5 font-bold text-center">Dismissal</th>
                            <th className="p-2.5 font-bold text-center">Hostile</th>
                            <th className="p-2.5 font-bold text-center">Wage/Hr</th>
                            <th className="p-2.5 font-bold text-center">Bias</th>
                            <th className="p-2.5 font-bold text-center">Score</th>
                          </tr>
                        </thead>
                        <tbody>
                          {scannedPolicies.map((p, idx) => {
                            const isSelected = selectedPolicyIndex === idx;
                            
                            // Helper to check risk level per category
                            const getCellStatus = (category: 'severance' | 'hostile' | 'wageHour' | 'discrimination') => {
                              const catFindings = p.findings.filter(f => f.category === category);
                              const reds = catFindings.filter(f => f.level === 'red').length;
                              const ambers = catFindings.filter(f => f.level === 'amber').length;
                              if (reds > 0) return 'red';
                              if (ambers > 0) return 'amber';
                              return 'green';
                            };

                            const categoriesList: Array<'severance' | 'hostile' | 'wageHour' | 'discrimination'> = ['severance', 'hostile', 'wageHour', 'discrimination'];

                            return (
                              <tr
                                key={idx}
                                onClick={() => setSelectedPolicyIndex(idx)}
                                className={`border-b border-slate-900/50 last:border-0 hover:bg-slate-900/40 cursor-pointer transition ${
                                  isSelected ? 'bg-indigo-950/30 border-l-2 border-l-indigo-500' : ''
                                }`}
                              >
                                <td className="p-2 truncate max-w-[110px]" title={p.name}>
                                  <div className="flex flex-col min-w-0">
                                    <span className="font-bold text-slate-200 truncate block">{p.name}</span>
                                    <span className="text-[8px] text-slate-500 font-mono">{(p.size / 1024).toFixed(1)} KB</span>
                                  </div>
                                </td>
                                {categoriesList.map((cat) => {
                                  const status = getCellStatus(cat);
                                  const count = p.categories[cat];
                                  return (
                                    <td key={cat} className="p-2 text-center">
                                      <div
                                        className={`inline-flex items-center justify-center w-6 h-5 rounded font-mono text-[9px] font-bold ${
                                          status === 'red'
                                            ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                                            : status === 'amber'
                                            ? 'bg-amber-400/10 text-amber-300 border border-amber-400/30'
                                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'
                                        }`}
                                        title={`${cat} risks: ${count} found`}
                                      >
                                        {count > 0 ? `${count}F` : '✓'}
                                      </div>
                                    </td>
                                  );
                                })}
                                <td className="p-2 text-center">
                                  <span className={`text-[11px] font-bold font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-850 ${
                                    p.score < 50 ? 'text-red-400 border-red-500/20' : p.score < 80 ? 'text-amber-300 border-amber-500/20' : 'text-emerald-400 border-emerald-500/20'
                                  }`}>
                                    {p.score}%
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {/* Active Policy detailed findings inspector */}
                    {selectedPolicyIndex !== null && scannedPolicies[selectedPolicyIndex] && (
                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-850" id="policy-detailed-results">
                        <div className="flex items-center justify-between mb-2 border-b border-slate-900 pb-1.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <FileText className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                            <span className="text-xs font-bold text-indigo-300 truncate font-mono">
                              {scannedPolicies[selectedPolicyIndex].name}
                            </span>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setScannedPolicies(prev => {
                                const filtered = prev.filter((_, i) => i !== selectedPolicyIndex);
                                if (filtered.length === 0) {
                                  setSelectedPolicyIndex(null);
                                } else {
                                  setSelectedPolicyIndex(Math.max(0, selectedPolicyIndex - 1));
                                }
                                return filtered;
                              });
                              showToast("Document deleted from suite.");
                            }}
                            className="p-1 hover:bg-slate-900 rounded text-slate-500 hover:text-red-400 transition cursor-pointer"
                            title="Remove Document"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                          {scannedPolicies[selectedPolicyIndex].findings.map((item, idx) => (
                            <div key={idx} className="text-xs border-b border-slate-900/40 last:border-0 pb-2 mb-1.5 last:pb-0 last:mb-0">
                              <div className="flex flex-wrap items-center gap-1.5 font-bold mb-1 text-[11px]">
                                <span className={`w-1.5 h-1.5 rounded-full ${item.level === 'red' ? 'bg-red-500' : item.level === 'amber' ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                                <span className={`text-[8px] uppercase font-mono px-1 rounded ${
                                  item.category === 'severance' ? 'bg-purple-950/60 text-purple-300 border border-purple-900/30' :
                                  item.category === 'hostile' ? 'bg-blue-950/60 text-blue-300 border border-blue-900/30' :
                                  item.category === 'wageHour' ? 'bg-orange-950/60 text-orange-300 border border-orange-900/30' :
                                  'bg-pink-950/60 text-pink-300 border border-pink-900/30'
                                }`}>
                                  {item.category === 'wageHour' ? 'Wage & Hour' : item.category}
                                </span>
                                <span className={item.level === 'red' ? 'text-red-400 line-through' : item.level === 'amber' ? 'text-amber-300' : 'text-emerald-400'}>
                                  "{item.text}"
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-400 leading-normal font-sans">{item.explanation}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-6 border border-slate-850 bg-slate-950/40 rounded-xl" id="heatmap-empty-state">
                    <Scale className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-300">No Policy Documents Loaded</p>
                    <p className="text-[10px] text-slate-500 max-w-[200px] mx-auto mt-1 leading-normal">
                      Drag and drop text files above or load the standard sample set to test the multi-policy heatmap.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right Preview Suite (8 columns) */}
        <section className="lg:col-span-8 bg-slate-900 rounded-xl border border-slate-800 shadow-xl flex flex-col min-h-[600px] overflow-hidden" id="workspace-previews">
          
          {/* Tabs Navigator */}
          <nav className="flex flex-wrap border-b border-slate-800 bg-slate-900/90 sticky top-0 z-30" id="tabs-nav">
            {[
              { id: 'strategy', label: 'Strategy & Targeting', icon: Target },
              { id: 'facebook', label: 'FB & Instagram', icon: Facebook },
              { id: 'google', label: 'Google Ads', icon: Search },
              { id: 'linkedin', label: 'LinkedIn Ads', icon: Linkedin },
              { id: 'video', label: 'Video Scripts', icon: Video },
              { id: 'retargeting', label: 'Retargeting Hub', icon: Layers },
              { id: 'testing', label: 'Testing Matrix', icon: RefreshCw },
              { id: 'execution', label: 'Execution Roadmap', icon: CheckCircle2 }
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as any)}
                  className={`flex items-center gap-1.5 px-4 py-3.5 text-xs font-semibold transition border-b-2 whitespace-nowrap ${activeTab === t.id ? 'border-indigo-500 bg-slate-800/40 text-white' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-850'}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              );
            })}
          </nav>

          {/* Dynamic Export Action Row inside Workspace Tab */}
          <div className="bg-slate-950 px-6 py-2.5 border-b border-slate-800/60 flex items-center justify-between text-xs gap-4" id="actions-row">
            <div className="flex items-center gap-3 overflow-hidden min-w-0">
              <span className="text-slate-400 font-mono truncate">
                Value Proposition: <strong className="text-indigo-300 font-sans font-medium">{campaign.valueProposition}</strong>
              </span>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/10 shrink-0" title="Manual edits are automatically saved to your browser cache">
                <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Auto-saved</span>
              </span>
            </div>
            <button
              onClick={downloadCSV}
              className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 bg-emerald-950/40 px-2.5 py-1 rounded border border-emerald-900/40 transition shrink-0 cursor-pointer"
              id="export-csv-btn"
            >
              <FileDown className="w-3 h-3" />
              Download CSV Upload
            </button>
          </div>

          {/* Active Tab Workspace Canvas */}
          <div className="flex-1 p-6 overflow-y-auto" id="workspace-canvas">
            
            {/* 1. STRATEGY & TARGETING TAB */}
            {activeTab === 'strategy' && (
              <div className="space-y-6" id="strategy-view">
                <div className="bg-gradient-to-r from-indigo-950/20 to-slate-900 p-5 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-indigo-400 mb-2">
                    <Scale className="w-5 h-5" />
                    <span className="font-bold text-xs uppercase tracking-wider">Product Scope Definition</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{campaign.productName} — Compliance Assured</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {campaign.valueProposition}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Target Demographics */}
                  <div className="bg-slate-950 rounded-xl p-5 border border-slate-800">
                    <div className="flex items-center gap-2 mb-3.5 border-b border-slate-900 pb-2">
                      <Users className="w-4 h-4 text-indigo-400" />
                      <h4 className="font-bold text-sm text-white">HR Demographics Targeting</h4>
                    </div>
                    <ul className="space-y-2.5">
                      {campaign.audienceTargeting.demographics.map((item, idx) => (
                        <li key={idx} className="flex gap-2.5 text-xs text-slate-300 items-start">
                          <Check className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Platform Interests & Exclusions */}
                  <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-4">
                    <div>
                      <h5 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-2">Interests (Meta, LinkedIn, Google)</h5>
                      <div className="flex flex-wrap gap-2">
                        {campaign.audienceTargeting.interests.flatMap(i => i.split(', ')).map((item, idx) => (
                          <span key={idx} className="text-[11px] font-mono px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg text-indigo-300">
                            🏷️ {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-2">Target Exclusions</h5>
                      <div className="space-y-2">
                        {campaign.audienceTargeting.exclusions.map((item, idx) => (
                          <div key={idx} className="flex gap-2 text-xs text-slate-400 items-start">
                            <span className="text-red-500 shrink-0">✕</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Custom Audiences & Retargeting Tactics */}
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-800">
                  <div className="flex items-center gap-2 mb-3.5 border-b border-slate-900 pb-2">
                    <Layers className="w-4 h-4 text-indigo-400" />
                    <h4 className="font-bold text-sm text-white">Custom Audience Matrix & Retargeting Strategy</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {campaign.audienceTargeting.customAudienceStrategies.map((item, idx) => (
                      <div key={idx} className="bg-slate-900 p-3.5 rounded-lg border border-slate-800/60">
                        <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block mb-1">Tactic 0{idx+1}</span>
                        <p className="text-xs text-slate-300 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Budget & Core KPIs */}
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-800" id="budget-kpis">
                  <div className="flex items-center justify-between mb-4 border-b border-slate-900 pb-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-indigo-400" />
                      <h4 className="font-bold text-sm text-white">Budget Allocation & Conversion KPIs</h4>
                    </div>
                    <span className="text-xs text-emerald-400 font-semibold bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-900/40">B2B SaaS Projections</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-center">
                    <div className="p-4 bg-slate-900 rounded-lg border border-slate-800/40">
                      <DollarSign className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Recommended Budget</span>
                      <strong className="text-base text-white mt-1 block">{campaign.budgetBidding.dailyBudgetRecommendation}</strong>
                    </div>

                    <div className="p-4 bg-slate-900 rounded-lg border border-slate-800/40">
                      <Briefcase className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Bidding Strategy</span>
                      <strong className="text-xs text-slate-200 mt-1 block font-mono">{campaign.budgetBidding.biddingStrategy}</strong>
                    </div>

                    <div className="p-4 bg-slate-900 rounded-lg border border-slate-800/40">
                      <Target className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Expected Benchmarks</span>
                      <div className="text-[11px] text-indigo-300 mt-1 space-y-0.5 font-mono">
                        <div>CTR: {campaign.budgetBidding.kpis.ctr}</div>
                        <div>CPC: {campaign.budgetBidding.kpis.cpc}</div>
                        <div>Conv. Rate: {campaign.budgetBidding.kpis.conversionRate}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recharts Visual Optimization Trend Chart */}
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-800" id="campaign-performance-trend">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 border-b border-slate-900 pb-3">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-indigo-400" />
                      <h4 className="font-bold text-sm text-white">Projected Campaign Optimization Trend (6-Week Forecast)</h4>
                    </div>
                    
                    {/* Interactive Trend Filter Controls & Export Group */}
                    <div className="flex items-center flex-wrap gap-2">
                      {/* Historical Duration Filter Toggle */}
                      <div className="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800" id="duration-filter-group">
                        <button
                          onClick={() => setHistoricalDuration('6w')}
                          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${historicalDuration === '6w' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                          title="Show 6-Week Forecast"
                        >
                          6-Week
                        </button>
                        <button
                          onClick={() => setHistoricalDuration('12w')}
                          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${historicalDuration === '12w' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                          title="Show 12-Week Forecast"
                        >
                          12-Week
                        </button>
                        <button
                          onClick={() => setHistoricalDuration('ytd')}
                          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${historicalDuration === 'ytd' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                          title="Show Year-to-Date Monthly Trend"
                        >
                          YTD
                        </button>
                      </div>

                      <div className="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800" id="trend-toggle-group">
                        <button
                          onClick={() => setTrendDisplayMode('both')}
                          className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${trendDisplayMode === 'both' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                          id="toggle-trend-both"
                        >
                          All Metrics
                        </button>
                        <button
                          onClick={() => setTrendDisplayMode('ctr')}
                          className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${trendDisplayMode === 'ctr' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                          id="toggle-trend-ctr"
                        >
                          CTR Only
                        </button>
                        <button
                          onClick={() => setTrendDisplayMode('cpc')}
                          className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${trendDisplayMode === 'cpc' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                          id="toggle-trend-cpc"
                        >
                          CPC Only
                        </button>
                      </div>

                      {/* Year-over-Year / Previous Month Benchmark Toggle */}
                      <label 
                        className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer select-none transition-all" 
                        id="benchmark-overlay-toggle"
                        title="Overlay historical data from the previous month to benchmark performance"
                      >
                        <input
                          type="checkbox"
                          checked={showHistoricalOverlay}
                          onChange={(e) => setShowHistoricalOverlay(e.target.checked)}
                          className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500/30 focus:ring-offset-0 bg-slate-950 w-3.5 h-3.5 cursor-pointer accent-indigo-500"
                        />
                        <span>Benchmark Overlay (Prev Month)</span>
                      </label>

                      {/* Moving Average Toggle */}
                      <label 
                        className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer select-none transition-all" 
                        id="moving-average-toggle"
                        title="Overlay smoothed 2-week moving average to smooth out weekly volatility of projection data"
                      >
                        <input
                          type="checkbox"
                          checked={showMovingAverage}
                          onChange={(e) => setShowMovingAverage(e.target.checked)}
                          className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500/30 focus:ring-offset-0 bg-slate-950 w-3.5 h-3.5 cursor-pointer accent-indigo-500"
                        />
                        <span>Moving Average (2-Week SMA)</span>
                      </label>

                      {/* Trendline Visibility Toggle Button (Custom raw data toggle) */}
                      <button
                        onClick={() => setShowTrendlines(!showTrendlines)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          showTrendlines 
                            ? 'bg-indigo-950/40 border-indigo-500/50 text-indigo-300 hover:text-indigo-200' 
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                        id="toggle-trendlines-btn"
                        title="Toggle trendline view or display raw data points only for a cleaner look"
                      >
                        <Layers className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{showTrendlines ? "Trendlines + Points" : "Points Only"}</span>
                      </button>

                      {/* Volatility Warning Alerts Toggle */}
                      <label 
                        className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer select-none transition-all ${
                          showVolatilityWarnings 
                            ? 'bg-amber-950/40 border-amber-500/50 text-amber-300 hover:text-amber-200' 
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`} 
                        id="volatility-alerts-toggle"
                        title="Highlight weeks where projected data shows unusual volatility or potential KPI divergence"
                      >
                        <input
                          type="checkbox"
                          checked={showVolatilityWarnings}
                          onChange={(e) => setShowVolatilityWarnings(e.target.checked)}
                          className="rounded border-slate-700 text-amber-500 focus:ring-amber-500/30 focus:ring-offset-0 bg-slate-950 w-3.5 h-3.5 cursor-pointer accent-amber-500"
                        />
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>Volatility Warnings</span>
                        </span>
                      </label>

                      <button
                        onClick={handleExportChartData}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all cursor-pointer"
                        id="export-trend-data"
                        title="Export current trend dataset as a CSV file"
                      >
                        <FileDown className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Export Chart Data</span>
                      </button>

                      {/* Reset Zoom/Pan Button */}
                      <button
                        onClick={() => {
                          setHistoricalDuration('6w');
                          setBrushResetKey(prev => prev + 1);
                          setActiveContextWeek(null);
                          setClickedContextWeek(null);
                          setHoveredWeek(null);
                          setUseSavitzkyGolay(false);
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all cursor-pointer"
                        id="reset-chart-zoom-pan"
                        title="Reset chart zoom, brush boundaries, and duration back to 6-week default"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-rose-400" />
                        <span>Reset Zoom/Pan</span>
                      </button>

                      {/* Savitzky-Golay Smoothing Toggle Button */}
                      <button
                        onClick={() => setUseSavitzkyGolay(!useSavitzkyGolay)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          useSavitzkyGolay 
                            ? 'bg-indigo-950/40 border-indigo-500/50 text-indigo-300 hover:text-indigo-200' 
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                        id="toggle-savitzky-golay"
                        title="Apply a 5-point quadratic Savitzky-Golay smoothing filter to the trendlines to reduce sensitivity to minor weekly fluctuations"
                      >
                        <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{useSavitzkyGolay ? "Savitzky-Golay Active" : "Apply SG Smoothing"}</span>
                      </button>
                    </div>
                  </div>

                   <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    Visualizing the direct impact of split-testing multiple ad creatives and platform angles. Over time, continuous adaptation of Inhouse legal copy reduces average Cost-Per-Click (CPC) while scaling Click-Through Rate (CTR).
                  </p>

                  {showVolatilityWarnings && (
                    <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl" id="volatility-alerts-panel">
                      <div className="flex items-center gap-1.5 text-xs text-amber-400 font-extrabold mb-2 uppercase font-mono tracking-wide">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        <span>KPI Volatility & Divergence Indicators Detected</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div 
                          className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800/80 hover:border-amber-500/35 transition-all cursor-pointer group"
                          onClick={() => {
                            const isCurrentlySelected = clickedContextWeek === 'Week 3';
                            const nextWeek = isCurrentlySelected ? null : 'Week 3';
                            const nextId = isCurrentlySelected ? null : 'wk3';
                            setClickedContextWeek(nextWeek);
                            setClickedInflectionPoint(nextId);
                            setActiveContextWeek(nextWeek);
                            setSelectedInflectionPoint(nextId);
                          }}
                          onMouseEnter={() => {
                            setActiveContextWeek('Week 3');
                            setSelectedInflectionPoint('wk3');
                          }}
                          onMouseLeave={() => {
                            setActiveContextWeek(clickedContextWeek);
                            setSelectedInflectionPoint(clickedInflectionPoint);
                          }}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-slate-200 group-hover:text-amber-300 transition">Week 3: Angle Split Divergence</span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold uppercase">Moderate Alert</span>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-normal">
                            Projected CTR rises by <span className="text-emerald-400 font-bold">+25.8%</span> while CPC decline rate slows down. Diverging slope highlights copy-fatigue risk; rotation of "Inhouse" copy is advised.
                          </p>
                        </div>
                        <div 
                          className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800/80 hover:border-rose-500/35 transition-all cursor-pointer group"
                          onClick={() => {
                            const isCurrentlySelected = clickedContextWeek === 'Week 5';
                            const nextWeek = isCurrentlySelected ? null : 'Week 5';
                            const nextId = isCurrentlySelected ? null : 'wk5';
                            setClickedContextWeek(nextWeek);
                            setClickedInflectionPoint(nextId);
                            setActiveContextWeek(nextWeek);
                            setSelectedInflectionPoint(nextId);
                          }}
                          onMouseEnter={() => {
                            setActiveContextWeek('Week 5');
                            setSelectedInflectionPoint('wk5');
                          }}
                          onMouseLeave={() => {
                            setActiveContextWeek(clickedContextWeek);
                            setSelectedInflectionPoint(clickedInflectionPoint);
                          }}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-slate-200 group-hover:text-rose-300 transition">Week 5: Bid Cap Saturation</span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold uppercase">Critical Alert</span>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-normal">
                            CPC plateaus at <span className="text-amber-400 font-bold">$3.65</span> floor limit. Acquisition gains show heavy volatility. Action: Apply hard CPA bidding caps to stabilize.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {(() => {
                    const rawTrendData = historicalDuration === '6w' 
                      ? [
                          { name: 'Week 1', CTR: 1.20, CPC: 5.80, prevCTR: 0.95, prevCPC: 6.20, maCTR: 1.20, maCPC: 5.80 },
                          { name: 'Week 2', CTR: 1.55, CPC: 5.10, prevCTR: 1.05, prevCPC: 5.95, maCTR: 1.38, maCPC: 5.45 },
                          { name: 'Week 3', CTR: 1.95, CPC: 4.40, prevCTR: 1.15, prevCPC: 5.80, maCTR: 1.75, maCPC: 4.75 },
                          { name: 'Week 4', CTR: 2.30, CPC: 3.90, prevCTR: 1.25, prevCPC: 5.65, maCTR: 2.13, maCPC: 4.15 },
                          { name: 'Week 5', CTR: 2.75, CPC: 3.65, prevCTR: 1.30, prevCPC: 5.50, maCTR: 2.53, maCPC: 3.78 },
                          { name: 'Week 6', CTR: 3.20, CPC: 3.30, prevCTR: 1.40, prevCPC: 5.40, maCTR: 2.98, maCPC: 3.48 },
                        ]
                      : historicalDuration === '12w'
                      ? [
                          { name: 'Week 1', CTR: 1.20, CPC: 5.80, prevCTR: 0.95, prevCPC: 6.20, maCTR: 1.20, maCPC: 5.80 },
                          { name: 'Week 2', CTR: 1.55, CPC: 5.10, prevCTR: 1.05, prevCPC: 5.95, maCTR: 1.38, maCPC: 5.45 },
                          { name: 'Week 3', CTR: 1.95, CPC: 4.40, prevCTR: 1.15, prevCPC: 5.80, maCTR: 1.75, maCPC: 4.75 },
                          { name: 'Week 4', CTR: 2.30, CPC: 3.90, prevCTR: 1.25, prevCPC: 5.65, maCTR: 2.13, maCPC: 4.15 },
                          { name: 'Week 5', CTR: 2.75, CPC: 3.65, prevCTR: 1.30, prevCPC: 5.50, maCTR: 2.53, maCPC: 3.78 },
                          { name: 'Week 6', CTR: 3.20, CPC: 3.30, prevCTR: 1.40, prevCPC: 5.40, maCTR: 2.98, maCPC: 3.48 },
                          { name: 'Week 7', CTR: 3.40, CPC: 3.15, prevCTR: 1.45, prevCPC: 5.30, maCTR: 3.30, maCPC: 3.23 },
                          { name: 'Week 8', CTR: 3.65, CPC: 2.95, prevCTR: 1.50, prevCPC: 5.20, maCTR: 3.53, maCPC: 3.05 },
                          { name: 'Week 9', CTR: 3.80, CPC: 2.85, prevCTR: 1.55, prevCPC: 5.15, maCTR: 3.73, maCPC: 2.90 },
                          { name: 'Week 10', CTR: 4.05, CPC: 2.70, prevCTR: 1.60, prevCPC: 5.10, maCTR: 3.93, maCPC: 2.78 },
                          { name: 'Week 11', CTR: 4.15, CPC: 2.65, prevCTR: 1.62, prevCPC: 5.05, maCTR: 4.10, maCPC: 2.68 },
                          { name: 'Week 12', CTR: 4.30, CPC: 2.55, prevCTR: 1.65, prevCPC: 5.00, maCTR: 4.23, maCPC: 2.60 },
                        ]
                      : [
                          { name: 'Jan 2026', CTR: 0.85, CPC: 6.50, prevCTR: 0.70, prevCPC: 7.00, maCTR: 0.85, maCPC: 6.50 },
                          { name: 'Feb 2026', CTR: 1.30, CPC: 5.40, prevCTR: 0.95, prevCPC: 6.10, maCTR: 1.08, maCPC: 5.95 },
                          { name: 'Mar 2026', CTR: 1.85, CPC: 4.60, prevCTR: 1.10, prevCPC: 5.75, maCTR: 1.58, maCPC: 5.00 },
                          { name: 'Apr 2026', CTR: 2.40, CPC: 3.85, prevCTR: 1.25, prevCPC: 5.55, maCTR: 2.13, maCPC: 4.23 },
                          { name: 'May 2026', CTR: 3.05, CPC: 3.40, prevCTR: 1.38, prevCPC: 5.45, maCTR: 2.73, maCPC: 3.63 },
                          { name: 'Jun 2026', CTR: 3.60, CPC: 3.10, prevCTR: 1.50, prevCPC: 5.30, maCTR: 3.33, maCPC: 3.25 },
                        ];

                    const applySavitzkyGolay = (arr: number[]) => {
                      const n = arr.length;
                      if (n < 5) {
                        const res = [...arr];
                        for (let i = 1; i < n - 1; i++) {
                          res[i] = (arr[i-1] + arr[i] + arr[i+1]) / 3;
                        }
                        return res;
                      }
                      const res = [...arr];
                      for (let i = 2; i < n - 2; i++) {
                        res[i] = (-3 * arr[i-2] + 12 * arr[i-1] + 17 * arr[i] + 12 * arr[i+1] - 3 * arr[i+2]) / 35;
                      }
                      res[0] = (31 * arr[0] + 9 * arr[1] - 3 * arr[2] - 5 * arr[3] + 3 * arr[4]) / 35;
                      res[1] = (9 * arr[0] + 13 * arr[1] + 12 * arr[2] + 6 * arr[3] - 5 * arr[4]) / 35;
                      res[n-2] = (-5 * arr[n-5] + 6 * arr[n-4] + 12 * arr[n-3] + 13 * arr[n-2] + 9 * arr[n-1]) / 35;
                      res[n-1] = (3 * arr[n-5] - 5 * arr[n-4] - 3 * arr[n-3] + 9 * arr[n-2] + 31 * arr[n-1]) / 35;
                      return res;
                    };

                    let localTrendData = rawTrendData;
                    if (useSavitzkyGolay) {
                      const ctrs = rawTrendData.map(d => d.CTR);
                      const cpcs = rawTrendData.map(d => d.CPC);
                      const prevCtrs = rawTrendData.map(d => d.prevCTR);
                      const prevCpcs = rawTrendData.map(d => d.prevCPC);
                      const maCtrs = rawTrendData.map(d => d.maCTR);
                      const maCpcs = rawTrendData.map(d => d.maCPC);

                      const smoothCtrs = applySavitzkyGolay(ctrs);
                      const smoothCpcs = applySavitzkyGolay(cpcs);
                      const smoothPrevCtrs = applySavitzkyGolay(prevCtrs);
                      const smoothPrevCpcs = applySavitzkyGolay(prevCpcs);
                      const smoothMaCtrs = applySavitzkyGolay(maCtrs);
                      const smoothMaCpcs = applySavitzkyGolay(maCpcs);

                      localTrendData = rawTrendData.map((d, i) => ({
                        ...d,
                        CTR: smoothCtrs[i],
                        CPC: smoothCpcs[i],
                        prevCTR: smoothPrevCtrs[i],
                        prevCPC: smoothPrevCpcs[i],
                        maCTR: smoothMaCtrs[i],
                        maCPC: smoothMaCpcs[i],
                      }));
                    }

                    const CustomChartTooltip = ({ active, payload, label }: any) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="backdrop-blur-md bg-slate-950/85 border border-slate-800 rounded-xl p-3 shadow-2xl space-y-1.5 max-w-[240px]">
                            <p className="text-[10px] font-mono font-extrabold text-slate-400 uppercase tracking-wider">{label}</p>
                            <div className="space-y-1">
                              {payload.map((item: any, index: number) => {
                                const isCtr = item.dataKey.toLowerCase().includes('ctr');
                                const color = item.stroke || item.color;
                                const valueFormatted = isCtr ? `${item.value.toFixed(2)}%` : `$${item.value.toFixed(2)}`;
                                return (
                                  <div key={index} className="flex items-center justify-between gap-4 text-xs font-mono">
                                    <span className="text-slate-300 flex items-center gap-1.5">
                                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }}></span>
                                      {item.name.split(' (')[0]}
                                    </span>
                                    <span className="font-bold" style={{ color: color }}>{valueFormatted}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      }
                      return null;
                    };

                    const ctrValues = localTrendData.map(d => d.CTR);
                    const ctrMean = ctrValues.reduce((a, b) => a + b, 0) / ctrValues.length;
                    const ctrStdDev = Math.sqrt(ctrValues.reduce((a, b) => a + Math.pow(b - ctrMean, 2), 0) / ctrValues.length);
                    const ctrSafeThreshold = 0.50; // 0.50%
                    const ctrExceeded = ctrStdDev > ctrSafeThreshold;

                    const cpcValues = localTrendData.map(d => d.CPC);
                    const cpcMean = cpcValues.reduce((a, b) => a + b, 0) / cpcValues.length;
                    const cpcStdDev = Math.sqrt(cpcValues.reduce((a, b) => a + Math.pow(b - cpcMean, 2), 0) / cpcValues.length);
                    const cpcSafeThreshold = 0.75; // $0.75
                    const cpcExceeded = cpcStdDev > cpcSafeThreshold;

                    // Compute relative deviation from previous/benchmark values for both CTR and CPC to identify maximum variance point
                    const weekDeviations = localTrendData.map((item) => {
                      const ctrDev = Math.abs(item.CTR - item.prevCTR) / item.prevCTR;
                      const cpcDev = Math.abs(item.CPC - item.prevCPC) / item.prevCPC;
                      const totalDeviation = ctrDev + cpcDev;
                      return { name: item.name, total: totalDeviation, ctrDev, cpcDev };
                    });

                    const highestVarWeekObj = [...weekDeviations].sort((a, b) => b.total - a.total)[0];
                    const highestVarianceWeek = highestVarWeekObj ? highestVarWeekObj.name : 'Week 6';
                    const highestVarianceVal = highestVarWeekObj ? highestVarWeekObj.total : 0;

                    return (
                      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start" id="trend-content-grid">
                        <div className="lg:col-span-3 space-y-4">
                          <div className="h-72 w-full" style={{ minHeight: '320px' }} key={brushResetKey}>
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart
                                onClick={(state) => {
                                  if (state && state.activeLabel) {
                                    const label = state.activeLabel;
                                    const isCurrentlySelected = clickedContextWeek === label;
                                    const nextWeek = isCurrentlySelected ? null : label;
                                    const nextId = isCurrentlySelected ? null : (label === 'Week 3' ? 'wk3' : label === 'Week 5' ? 'wk5' : null);
                                    setClickedContextWeek(nextWeek);
                                    setClickedInflectionPoint(nextId);
                                    setActiveContextWeek(nextWeek);
                                    setSelectedInflectionPoint(nextId);
                                  }
                                }}
                                onMouseMove={(state) => {
                                  if (state && state.activeLabel) {
                                    const label = state.activeLabel;
                                    setHoveredWeek(label);
                                    if (activeContextWeek !== label) {
                                      setActiveContextWeek(label);
                                      if (label === 'Week 3') {
                                        setSelectedInflectionPoint('wk3');
                                      } else if (label === 'Week 5') {
                                        setSelectedInflectionPoint('wk5');
                                      } else {
                                        setSelectedInflectionPoint(null);
                                      }
                                    }
                                  } else {
                                    setHoveredWeek(null);
                                  }
                                }}
                                onMouseLeave={() => {
                                  setHoveredWeek(null);
                                  setActiveContextWeek(clickedContextWeek);
                                  setSelectedInflectionPoint(clickedInflectionPoint);
                                }}
                                style={{ cursor: 'pointer' }}
                                data={localTrendData}
                                margin={{ top: 10, right: 30, left: 5, bottom: 5 }}
                              >
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                              
                              {(trendDisplayMode === 'both' || trendDisplayMode === 'ctr') && (
                                <YAxis 
                                  yAxisId="left" 
                                  stroke="#818cf8" 
                                  fontSize={11} 
                                  tickLine={false}
                                  domain={[0, 4]}
                                  tickFormatter={(v) => `${v}%`}
                                  label={{ value: 'CTR (%)', angle: -90, position: 'insideLeft', fill: '#818cf8', fontSize: 10, offset: 10 }} 
                                />
                              )}
                              
                              {(trendDisplayMode === 'both' || trendDisplayMode === 'cpc') && (
                                <YAxis 
                                  yAxisId="right" 
                                  orientation="right" 
                                  stroke="#34d399" 
                                  fontSize={11} 
                                  tickLine={false}
                                  domain={[2, 7]}
                                  tickFormatter={(v) => `$${v}`}
                                  label={{ value: 'CPC ($)', angle: 90, position: 'insideRight', fill: '#34d399', fontSize: 10, offset: 10 }} 
                                />
                              )}
      
                              <Tooltip content={<CustomChartTooltip />} />
                              <Legend wrapperStyle={{ fontSize: 11, paddingTop: '10px' }} />
                              
                              {(trendDisplayMode === 'both' || trendDisplayMode === 'ctr') && (
                                <Line 
                                  yAxisId="left" 
                                  type="monotone" 
                                  dataKey="CTR" 
                                  stroke={showTrendlines ? "#818cf8" : "transparent"} 
                                  strokeWidth={showTrendlines ? (activeContextWeek ? 4 : 3) : 0} 
                                  activeDot={renderCustomActiveDot("#818cf8", 6)} 
                                  name="CTR (Click-Through Rate %)" 
                                  dot={renderCustomDot(activeContextWeek, "#818cf8", 4)} 
                                  style={{ 
                                    filter: showTrendlines && activeContextWeek ? 'drop-shadow(0 0 6px rgba(129, 140, 248, 0.45))' : 'none', 
                                    transition: 'all 0.3s ease' 
                                  }}
                                />
                              )}
      
                              {showHistoricalOverlay && (trendDisplayMode === 'both' || trendDisplayMode === 'ctr') && (
                                <Line 
                                  yAxisId="left" 
                                  type="monotone" 
                                  dataKey="prevCTR" 
                                  stroke={showTrendlines ? "#c084fc" : "transparent"} 
                                  strokeWidth={showTrendlines ? (activeContextWeek ? 3 : 2) : 0} 
                                  strokeDasharray="4 4" 
                                  activeDot={renderCustomActiveDot("#c084fc", 5)} 
                                  name="Benchmark CTR (Prev Month %)" 
                                  dot={renderCustomDot(activeContextWeek, "#c084fc", 3)} 
                                  style={{ 
                                    filter: showTrendlines && activeContextWeek ? 'drop-shadow(0 0 4px rgba(192, 132, 252, 0.3))' : 'none', 
                                    transition: 'all 0.3s ease' 
                                  }}
                                />
                              )}
      
                              {showMovingAverage && (trendDisplayMode === 'both' || trendDisplayMode === 'ctr') && (
                                <Line 
                                  yAxisId="left" 
                                  type="monotone" 
                                  dataKey="maCTR" 
                                  stroke={showTrendlines ? "#60a5fa" : "transparent"} 
                                  strokeWidth={showTrendlines ? (activeContextWeek ? 3 : 2) : 0} 
                                  strokeDasharray="2 2" 
                                  activeDot={renderCustomActiveDot("#60a5fa", 5)} 
                                  name="CTR (2-Week Moving Average %)" 
                                  dot={false}
                                  style={{ 
                                    filter: showTrendlines && activeContextWeek ? 'drop-shadow(0 0 4px rgba(96, 165, 250, 0.3))' : 'none', 
                                    transition: 'all 0.3s ease' 
                                  }}
                                />
                              )}
                              
                              {(trendDisplayMode === 'both' || trendDisplayMode === 'cpc') && (
                                <Line 
                                  yAxisId="right" 
                                  type="monotone" 
                                  dataKey="CPC" 
                                  stroke={showTrendlines ? "#34d399" : "transparent"} 
                                  strokeWidth={showTrendlines ? (activeContextWeek ? 4 : 3) : 0} 
                                  activeDot={renderCustomActiveDot("#34d399", 6)} 
                                  name="CPC (Cost-Per-Click $)" 
                                  dot={renderCustomDot(activeContextWeek, "#34d399", 4)} 
                                  style={{ 
                                    filter: showTrendlines && activeContextWeek ? 'drop-shadow(0 0 6px rgba(52, 211, 153, 0.45))' : 'none', 
                                    transition: 'all 0.3s ease' 
                                  }}
                                />
                              )}
      
                              {showHistoricalOverlay && (trendDisplayMode === 'both' || trendDisplayMode === 'cpc') && (
                                <Line 
                                  yAxisId="right" 
                                  type="monotone" 
                                  dataKey="prevCPC" 
                                  stroke={showTrendlines ? "#f43f5e" : "transparent"} 
                                  strokeWidth={showTrendlines ? (activeContextWeek ? 3 : 2) : 0} 
                                  strokeDasharray="4 4" 
                                  activeDot={renderCustomActiveDot("#f43f5e", 5)} 
                                  name="Benchmark CPC (Prev Month $)" 
                                  dot={renderCustomDot(activeContextWeek, "#f43f5e", 3)} 
                                  style={{ 
                                    filter: showTrendlines && activeContextWeek ? 'drop-shadow(0 0 4px rgba(244, 63, 94, 0.3))' : 'none', 
                                    transition: 'all 0.3s ease' 
                                  }}
                                />
                              )}
      
                              {showMovingAverage && (trendDisplayMode === 'both' || trendDisplayMode === 'cpc') && (
                                <Line 
                                  yAxisId="right" 
                                  type="monotone" 
                                  dataKey="maCPC" 
                                  stroke={showTrendlines ? "#fb923c" : "transparent"} 
                                  strokeWidth={showTrendlines ? (activeContextWeek ? 3 : 2) : 0} 
                                  strokeDasharray="2 2" 
                                  activeDot={renderCustomActiveDot("#fb923c", 5)} 
                                  name="CPC (2-Week Moving Average $)" 
                                  dot={false}
                                  style={{ 
                                    filter: showTrendlines && activeContextWeek ? 'drop-shadow(0 0 4px rgba(251, 146, 60, 0.3))' : 'none', 
                                    transition: 'all 0.3s ease' 
                                  }}
                                />
                              )}
      
                              {/* Interactive Inflection Point Callout Annotations */}
                              <ReferenceLine
                                x="Week 3"
                                stroke={selectedInflectionPoint === 'wk3' || activeContextWeek === 'Week 3' ? '#f59e0b' : selectedInflectionPoint ? '#f59e0b30' : '#f59e0b90'}
                              strokeDasharray={selectedInflectionPoint === 'wk3' || activeContextWeek === 'Week 3' ? '0' : '4 4'}
                              strokeWidth={selectedInflectionPoint === 'wk3' || activeContextWeek === 'Week 3' ? 2.5 : 1.5}
                              label={{
                                value: 'Week 3: Angle Split',
                                fill: selectedInflectionPoint === 'wk3' || activeContextWeek === 'Week 3' ? '#f59e0b' : selectedInflectionPoint ? '#f59e0b30' : '#f59e0b',
                                fontSize: 10,
                                position: 'top',
                                fontWeight: 'bold',
                              }}
                            />
    
                            <ReferenceLine
                              x="Week 5"
                              stroke={selectedInflectionPoint === 'wk5' || activeContextWeek === 'Week 5' ? '#f43f5e' : selectedInflectionPoint ? '#f43f5e30' : '#f43f5e90'}
                              strokeDasharray={selectedInflectionPoint === 'wk5' || activeContextWeek === 'Week 5' ? '0' : '4 4'}
                              strokeWidth={selectedInflectionPoint === 'wk5' || activeContextWeek === 'Week 5' ? 2.5 : 1.5}
                              label={{
                                value: 'Week 5: Bid Cap',
                                fill: selectedInflectionPoint === 'wk5' || activeContextWeek === 'Week 5' ? '#f43f5e' : selectedInflectionPoint ? '#f43f5e30' : '#f43f5e',
                                fontSize: 10,
                                position: 'top',
                                fontWeight: 'bold',
                              }}
                            />
    
                            {showVolatilityWarnings && (
                              <>
                                {/* Week 3 ReferenceArea band replacement (Thick semi-transparent line) */}
                                <ReferenceLine
                                  x="Week 3"
                                  stroke="#fbbf24"
                                  strokeWidth={48}
                                  opacity={0.08}
                                />
                                {/* Week 5 ReferenceArea band replacement (Thick semi-transparent line) */}
                                <ReferenceLine
                                  x="Week 5"
                                  stroke="#f43f5e"
                                  strokeWidth={48}
                                  opacity={0.08}
                                />
    
                                {/* Volatility Warning Reference Dots */}
                                {(trendDisplayMode === 'both' || trendDisplayMode === 'ctr') && (
                                  <>
                                    <ReferenceDot
                                      yAxisId="left"
                                      x="Week 3"
                                      y={1.95}
                                      r={6}
                                      fill="#fbbf24"
                                      stroke="#0f172a"
                                      strokeWidth={2}
                                    />
                                    <ReferenceDot
                                      yAxisId="left"
                                      x="Week 5"
                                      y={2.75}
                                      r={6}
                                      fill="#f43f5e"
                                      stroke="#0f172a"
                                      strokeWidth={2}
                                    />
                                  </>
                                )}
    
                                {(trendDisplayMode === 'both' || trendDisplayMode === 'cpc') && (
                                  <>
                                    <ReferenceDot
                                      yAxisId="right"
                                      x="Week 3"
                                      y={4.40}
                                      r={6}
                                      fill="#fbbf24"
                                      stroke="#0f172a"
                                      strokeWidth={2}
                                    />
                                    <ReferenceDot
                                      yAxisId="right"
                                      x="Week 5"
                                      y={3.65}
                                      r={6}
                                      fill="#f43f5e"
                                      stroke="#0f172a"
                                      strokeWidth={2}
                                    />
                                  </>
                                )}
                              </>
                            )}
    
                            {activeContextWeek && (
                              <ReferenceLine
                                x={activeContextWeek}
                                stroke="#6366f1"
                                strokeWidth={40}
                                opacity={0.18}
                              />
                            )}
    
                            {activeContextWeek && weekCoordinates[activeContextWeek] && (
                              <>
                                {(trendDisplayMode === 'both' || trendDisplayMode === 'ctr') && (
                                  <ReferenceDot
                                    yAxisId="left"
                                    x={activeContextWeek}
                                    y={weekCoordinates[activeContextWeek].ctr}
                                    r={8}
                                    fill="#818cf8"
                                    stroke="#ffffff"
                                    strokeWidth={2.5}
                                  />
                                )}
                                {(trendDisplayMode === 'both' || trendDisplayMode === 'cpc') && (
                                  <ReferenceDot
                                    yAxisId="right"
                                    x={activeContextWeek}
                                    y={weekCoordinates[activeContextWeek].cpc}
                                    r={8}
                                    fill="#34d399"
                                    stroke="#ffffff"
                                    strokeWidth={2.5}
                                  />
                                )}
                              </>
                            )}
    
                            {/* Interactive Zoom/Pan Brush Component */}
                            <Brush
                              dataKey="name"
                              height={22}
                              stroke="#6366f1"
                              fill="#090d16"
                              tickFormatter={(v) => v}
                              travellerWidth={8}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>

                      {/* KPI Summary Table (appears below the chart only when hovering over a data point) */}
                      <AnimatePresence mode="wait">
                        {hoveredWeek && (() => {
                          const hoveredData = localTrendData.find(d => d.name === hoveredWeek);
                          if (!hoveredData) return null;

                          const ctrDiff = hoveredData.CTR - hoveredData.prevCTR;
                          const ctrDiffPct = (ctrDiff / hoveredData.prevCTR) * 100;
                          const cpcDiff = hoveredData.CPC - hoveredData.prevCPC;
                          const cpcDiffPct = (cpcDiff / hoveredData.prevCPC) * 100;

                          return (
                            <motion.div
                              key={hoveredWeek}
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.25, ease: "easeOut" }}
                              className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl"
                              id="hover-kpi-summary"
                            >
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                                  <h5 className="font-bold text-xs text-white uppercase font-mono tracking-wider">
                                    KPI Summary: {hoveredWeek} Raw Values
                                  </h5>
                                </div>
                                <span className="text-[10px] text-slate-500 font-mono">Real-time Hover Stats</span>
                              </div>
                              <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse text-xs">
                                  <thead>
                                    <tr className="border-b border-slate-800 text-slate-400 font-mono text-[10px] uppercase tracking-wider">
                                      <th className="py-2 px-3">Metric</th>
                                      <th className="py-2 px-3 text-right text-indigo-300">Projected Value</th>
                                      <th className="py-2 px-3 text-right text-slate-400">Benchmark Value</th>
                                      <th className="py-2 px-3 text-right">Absolute Shift</th>
                                      <th className="py-2 px-3 text-right text-slate-400">2-Week SMA</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-800/40 text-slate-300 font-mono">
                                    <tr className="hover:bg-slate-950/40 transition-colors">
                                      <td className="py-2.5 px-3 font-semibold text-slate-200">Click-Through Rate (CTR)</td>
                                      <td className="py-2.5 px-3 text-right font-bold text-indigo-400">{hoveredData.CTR.toFixed(2)}%</td>
                                      <td className="py-2.5 px-3 text-right text-slate-400">{hoveredData.prevCTR.toFixed(2)}%</td>
                                      <td className={`py-2.5 px-3 text-right font-bold ${ctrDiff >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {ctrDiff >= 0 ? '+' : ''}{ctrDiff.toFixed(2)}% ({ctrDiffPct >= 0 ? '+' : ''}{ctrDiffPct.toFixed(1)}%)
                                      </td>
                                      <td className="py-2.5 px-3 text-right text-slate-400">{hoveredData.maCTR.toFixed(2)}%</td>
                                    </tr>
                                    <tr className="hover:bg-slate-950/40 transition-colors">
                                      <td className="py-2.5 px-3 font-semibold text-slate-200">Cost-Per-Click (CPC)</td>
                                      <td className="py-2.5 px-3 text-right font-bold text-emerald-400">${hoveredData.CPC.toFixed(2)}</td>
                                      <td className="py-2.5 px-3 text-right text-slate-400">${hoveredData.prevCPC.toFixed(2)}</td>
                                      <td className={`py-2.5 px-3 text-right font-bold ${cpcDiff <= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {cpcDiff >= 0 ? '+' : ''}${cpcDiff.toFixed(2)} ({cpcDiffPct >= 0 ? '+' : ''}{cpcDiffPct.toFixed(1)}%)
                                      </td>
                                      <td className="py-2.5 px-3 text-right text-slate-400">${hoveredData.maCPC.toFixed(2)}</td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </motion.div>
                          );
                        })()}
                      </AnimatePresence>
                    </div>

                      {/* Volatility Score Card */}
                      <div className="lg:col-span-1 bg-slate-900/60 rounded-xl border border-slate-800 p-4 space-y-4 shadow-md self-stretch flex flex-col justify-between" id="volatility-score-card">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                            <Shield className="w-4 h-4 text-indigo-400 shrink-0" />
                            <h5 className="font-bold text-xs text-white tracking-wide uppercase font-mono">Volatility Score</h5>
                          </div>
                          
                          <div className="space-y-3">
                            {/* CTR Metric */}
                            <div className="space-y-1">
                              <div className="flex justify-between items-baseline text-xs">
                                <span className="text-slate-400">CTR Std Dev (<span className="font-mono">σ</span>)</span>
                                <span className={`font-mono font-bold ${ctrExceeded ? 'text-amber-400' : 'text-emerald-400'}`}>
                                  {ctrStdDev.toFixed(3)}%
                                </span>
                              </div>
                              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800/60">
                                <div 
                                  className={`h-full rounded-full transition-all duration-500 ${ctrExceeded ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                  style={{ width: `${Math.min((ctrStdDev / ctrSafeThreshold) * 50, 100)}%` }}
                                />
                              </div>
                              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                                <span>Limit: {ctrSafeThreshold.toFixed(2)}%</span>
                                <span className={ctrExceeded ? 'text-amber-400 font-semibold' : 'text-emerald-500'}>
                                  {ctrExceeded ? 'Over limit' : 'Safe'}
                                </span>
                              </div>
                            </div>

                            {/* CPC Metric */}
                            <div className="space-y-1">
                              <div className="flex justify-between items-baseline text-xs">
                                <span className="text-slate-400">CPC Std Dev (<span className="font-mono">σ</span>)</span>
                                <span className={`font-mono font-bold ${cpcExceeded ? 'text-rose-400' : 'text-emerald-400'}`}>
                                  ${cpcStdDev.toFixed(3)}
                                </span>
                              </div>
                              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800/60">
                                <div 
                                  className={`h-full rounded-full transition-all duration-500 ${cpcExceeded ? 'bg-rose-500' : 'bg-emerald-500'}`}
                                  style={{ width: `${Math.min((cpcStdDev / cpcSafeThreshold) * 50, 100)}%` }}
                                />
                              </div>
                              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                                <span>Limit: ${cpcSafeThreshold.toFixed(2)}</span>
                                <span className={cpcExceeded ? 'text-rose-400 font-semibold' : 'text-emerald-500'}>
                                  {cpcExceeded ? 'Over limit' : 'Safe'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Peak Variance Detector section (Dynamically calculated and clickable) */}
                        <div className="bg-slate-950/80 p-3 rounded-lg border border-indigo-500/25 text-xs space-y-2 mt-1">
                          <div className="flex items-center justify-between">
                            <span className="text-indigo-400 font-bold text-[10px] uppercase font-mono tracking-wider flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-indigo-400 shrink-0" />
                              <span>Peak Variance Point</span>
                            </span>
                            <span className="text-slate-200 font-bold font-mono text-xs bg-indigo-950/50 px-1.5 py-0.5 rounded border border-indigo-900/40">
                              {highestVarianceWeek}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-normal">
                            Maximum combined benchmark deviation of <strong className="text-slate-300">{(highestVarianceVal * 100).toFixed(1)}%</strong> detected at <strong className="text-slate-300">{highestVarianceWeek}</strong>. Click below to inspect active tactics.
                          </p>
                          <button
                            id="trigger-highest-variance-overlay"
                            onClick={() => {
                              const nextId = highestVarianceWeek === 'Week 3' ? 'wk3' : highestVarianceWeek === 'Week 5' ? 'wk5' : null;
                              setClickedContextWeek(highestVarianceWeek);
                              setClickedInflectionPoint(nextId);
                              setActiveContextWeek(highestVarianceWeek);
                              setSelectedInflectionPoint(nextId);
                              
                              // Smooth scroll to the optimization overlay
                              setTimeout(() => {
                                const overlaySection = document.getElementById('campaign-context-overlay-section');
                                if (overlaySection) {
                                  overlaySection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                                }
                              }, 100);
                            }}
                            className="w-full py-1.5 px-2 bg-indigo-600 hover:bg-indigo-500 hover:text-white text-white font-semibold rounded text-[10px] font-mono transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm active:scale-[0.98]"
                          >
                            <span>Highlight & Open {highestVarianceWeek}</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Safe Threshold Warning Alerts */}
                        {(ctrExceeded || cpcExceeded) ? (
                          <div className="bg-amber-950/20 border border-amber-500/20 p-2.5 rounded-lg space-y-1.5 mt-auto">
                            <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-bold uppercase font-mono tracking-wide">
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                              <span>Variance Exceeded</span>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-normal">
                              Weekly standard deviation exceeds safe threshold parameters. High CTR growth relative to flat CPC indicates potential copy fatigue or bid cap saturation. Rotate copy regular.
                            </p>
                          </div>
                        ) : (
                          <div className="bg-emerald-950/20 border border-emerald-500/20 p-2.5 rounded-lg space-y-1 mt-auto">
                            <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-bold uppercase font-mono tracking-wide">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>Stable Variance</span>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-normal">
                              Performance variance is within safe limits. Standard deviations indicate consistent steady delivery projection.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    );
                  })()}

                  {/* Interactive Chart Click Guide & Live Overlay Panel */}
                  <div className="mt-4" id="campaign-context-overlay-section">
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/40 border border-slate-850 rounded-lg p-2.5 mb-3">
                      <span className="flex items-center gap-1.5 text-xs text-slate-300">
                        <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span>
                          <strong className="text-indigo-300">Interactive Click Guide:</strong>{' '}
                          <span className="text-slate-400">Click any point on the chart or select a week to overlay optimization tactics.</span>
                        </span>
                      </span>
                      <div className="flex items-center gap-1 flex-wrap">
                        {['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'].map((wk) => {
                          const isSelected = activeContextWeek === wk;
                          return (
                            <button
                              key={wk}
                              onClick={() => {
                                const isCurrentlySelected = clickedContextWeek === wk;
                                const nextWeek = isCurrentlySelected ? null : wk;
                                const nextId = isCurrentlySelected ? null : (wk === 'Week 3' ? 'wk3' : wk === 'Week 5' ? 'wk5' : null);
                                setClickedContextWeek(nextWeek);
                                setClickedInflectionPoint(nextId);
                                setActiveContextWeek(nextWeek);
                                setSelectedInflectionPoint(nextId);
                              }}
                              onMouseEnter={() => {
                                const nextId = wk === 'Week 3' ? 'wk3' : wk === 'Week 5' ? 'wk5' : null;
                                setActiveContextWeek(wk);
                                setSelectedInflectionPoint(nextId);
                              }}
                              onMouseLeave={() => {
                                setActiveContextWeek(clickedContextWeek);
                                setSelectedInflectionPoint(clickedInflectionPoint);
                              }}
                              className={`px-2 py-1 rounded text-xs font-mono font-medium border transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-indigo-600 border-indigo-500 text-white shadow shadow-indigo-950/50 font-bold'
                                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                              }`}
                              id={`select-context-${wk.replace(' ', '-')}`}
                            >
                              {wk}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      {activeContextWeek && campaignChanges[activeContextWeek] && (
                        <motion.div
                          key={activeContextWeek}
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="bg-gradient-to-br from-indigo-950/40 via-slate-950 to-emerald-950/20 border-2 border-indigo-500/40 rounded-xl p-4 shadow-xl relative overflow-hidden mb-4"
                          id="optimization-context-overlay"
                        >
                          {/* Ambient background glow */}
                          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
                          <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                          <button
                            onClick={() => {
                              setClickedContextWeek(null);
                              setClickedInflectionPoint(null);
                              setActiveContextWeek(null);
                              setSelectedInflectionPoint(null);
                            }}
                            className="absolute top-3 right-3 text-slate-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 p-1.5 rounded-full border border-slate-800 transition-all cursor-pointer"
                            title="Close overlay"
                            id="close-context-overlay"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>

                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                              {activeContextWeek}
                            </span>
                            <span className="text-[11px] font-bold font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 uppercase tracking-wider">
                              {campaignChanges[activeContextWeek].type}
                            </span>
                          </div>

                          <h4 className="text-sm md:text-base font-bold text-white mb-2 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-indigo-400" />
                            <span>{campaignChanges[activeContextWeek].title}</span>
                          </h4>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-3">
                            <div className="md:col-span-8">
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Precise Campaign Change Implemented</span>
                              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-900">
                                {campaignChanges[activeContextWeek].details}
                              </p>
                            </div>
                            <div className="md:col-span-4 flex flex-col justify-between">
                              <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-lg p-3 h-full flex flex-col justify-center">
                                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider block mb-1">Quantifiable Impact</span>
                                <p className="text-xs font-bold text-emerald-300 leading-normal">
                                  {campaignChanges[activeContextWeek].impact}
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Interactive Inflection Points and Tactics Panel */}
                  <div className="mt-6 border-t border-slate-900 pt-5" id="trend-annotations-panel">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Key Inflection Points & Optimization Tactics</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        {
                          id: 'wk3',
                          week: 'Week 3',
                          title: 'A/B Test Angle Split',
                          desc: 'Launched legally optimized copy variations & tailored legal landing pages. Click-Through Rate immediately rose by 25%.',
                          color: 'border-amber-500/30 hover:border-amber-500/60 bg-amber-950/10',
                          badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                          metric: 'CTR Impact: +0.40%'
                        },
                        {
                          id: 'wk5',
                          week: 'Week 5',
                          title: 'Value-Optimized Bid Capping',
                          desc: 'Switched from automated bidding to value-optimized cost capping on highest converting assets, forcing down CPC.',
                          color: 'border-rose-500/30 hover:border-rose-500/60 bg-rose-950/10',
                          badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                          metric: 'CPC Reduced: -$0.25'
                        }
                      ].map((pt) => {
                        const isSelected = selectedInflectionPoint === pt.id || activeContextWeek === pt.week;
                        return (
                          <div
                            key={pt.id}
                            onClick={() => {
                              const isCurrentlySelected = clickedInflectionPoint === pt.id;
                              const nextWeek = isCurrentlySelected ? null : pt.week;
                              const nextId = isCurrentlySelected ? null : pt.id;
                              setClickedContextWeek(nextWeek);
                              setClickedInflectionPoint(nextId);
                              setSelectedInflectionPoint(nextId);
                              setActiveContextWeek(nextWeek);
                            }}
                            onMouseEnter={() => {
                              setSelectedInflectionPoint(pt.id);
                              setActiveContextWeek(pt.week);
                            }}
                            onMouseLeave={() => {
                              setSelectedInflectionPoint(clickedInflectionPoint);
                              setActiveContextWeek(clickedContextWeek);
                            }}
                            className={`p-3 rounded-lg border text-left cursor-pointer transition-all duration-200 ${
                              isSelected 
                                ? 'bg-slate-900 border-indigo-500 shadow-md shadow-indigo-950/30 scale-[1.01]' 
                                : `${pt.color} bg-slate-950/40`
                            }`}
                            id={`inflection-point-${pt.id}`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border font-mono ${pt.badgeColor}`}>
                                  {pt.week}
                                </span>
                                <h5 className="font-bold text-xs text-white">{pt.title}</h5>
                              </div>
                              <span className="text-[10px] text-indigo-300 font-mono font-medium">{pt.metric}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 leading-normal">{pt.desc}</p>
                            <div className="mt-2 flex items-center justify-between text-[9px] text-slate-500 font-mono">
                              <span>Click to highlight on chart & view context</span>
                              {isSelected && <span className="text-indigo-400 font-semibold flex items-center gap-0.5">● Highlighted</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. FACEBOOK & INSTAGRAM ADS TAB */}
            {activeTab === 'facebook' && (
              <div className="space-y-6" id="facebook-view">
                
                {/* Selection bar for different Facebook ad angles */}
                <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4">
                  {[
                    { id: 'problem', label: '🛑 Problem-Focused' },
                    { id: 'benefit', label: '✨ Benefit-Focused' },
                    { id: 'social', label: '⭐⭐⭐⭐⭐ Social Proof' },
                    { id: 'urgency', label: '⏳ Urgency Angle' }
                  ].map((angle) => (
                    <button
                      key={angle.id}
                      onClick={() => setFacebookAngle(angle.id as any)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${facebookAngle === angle.id ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'}`}
                    >
                      {angle.label}
                    </button>
                  ))}
                </div>

                {/* Split Mockup Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* High Fidelity Visual Ad Mockup */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400">Live Interactive Ad Mockup</h4>
                    
                    {/* Facebook Post Box Mockup */}
                    <div className="bg-slate-950 rounded-lg border border-slate-800 overflow-hidden text-slate-200 text-sm max-w-[420px] mx-auto shadow-2xl">
                      {/* Post Header */}
                      <div className="p-3.5 flex items-center gap-2.5 border-b border-slate-900">
                        <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-indigo-400">
                          In
                        </div>
                        <div>
                          <div className="font-bold text-xs text-white hover:underline cursor-pointer flex items-center gap-1">
                            Inhouse HR Compliance Assistant
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/20 shrink-0" />
                          </div>
                          <div className="text-[10px] text-slate-400">Sponsored · Paid Campaign</div>
                        </div>
                      </div>

                      {/* Post Primary Body text (Direct editable context!) */}
                      <div className="p-3.5 space-y-2">
                        <textarea
                          value={facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.primaryText :
                                 facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.primaryText :
                                 facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.primaryText :
                                 campaign.facebookInstagram.urgency.primaryText}
                          onChange={(e) => updateCreativeField(['facebookInstagram', `${facebookAngle}Focused`, 'primaryText'], e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-indigo-500 rounded p-1 text-xs text-slate-300 leading-relaxed font-sans resize-y"
                          placeholder="Ad copy body text..."
                          rows={6}
                        />
                      </div>

                      {/* Simulated Creative Graphic Asset Display */}
                      <div className="bg-slate-900 border-y border-slate-900 relative aspect-video flex flex-col justify-between p-4 overflow-hidden group">
                        
                        {/* Interactive Gradient Compliance Illustration */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950 via-slate-900 to-slate-950 opacity-90" />
                        
                        {/* Color Highlight Warning Bar decoration inside ad design */}
                        <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center p-3">
                          <Shield className="w-12 h-12 text-indigo-500 mb-2 animate-pulse" />
                          <div className="text-white font-extrabold text-sm max-w-[280px] drop-shadow-md">
                            {facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.headline :
                             facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.headline :
                             facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.headline :
                             campaign.facebookInstagram.urgency.headline}
                          </div>
                          <div className="mt-2 flex items-center gap-1.5 bg-red-950/80 border border-red-800 px-2 py-0.5 rounded text-[9px] text-red-300 font-mono">
                            <AlertTriangle className="w-3 h-3 text-red-400" /> CATCH ILLEGAL HR MISSTEPS INSTANTLY
                          </div>
                        </div>

                        {/* Subtle watermarked overlay */}
                        <div className="relative z-10 w-full flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800/40 pt-2 font-mono">
                          <span>⚙️ Inhouse compliance core</span>
                          <span>🔒 Encrypted B2B SaaS</span>
                        </div>
                      </div>

                      {/* Ad Card Footer with CTA */}
                      <div className="p-3 bg-slate-900 border-t border-slate-900 flex justify-between items-center gap-3">
                        <div className="overflow-hidden">
                          <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider">INHOUSE.AI</div>
                          <div className="font-bold text-[11px] text-white truncate max-w-[220px]">
                            {facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.headline :
                             facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.headline :
                             facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.headline :
                             campaign.facebookInstagram.urgency.headline}
                          </div>
                        </div>
                        <button className="bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs px-3 py-1.5 rounded shrink-0 transition select-none">
                          {facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.cta :
                           facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.cta :
                           facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.cta :
                           campaign.facebookInstagram.urgency.cta}
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* Copy & AI Creative Brief Panel */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400">Copy & Image Prompts</h4>
                      <button
                        onClick={() => handleCopy(
                          `Headline: ${facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.headline :
                                      facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.headline :
                                      facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.headline :
                                      campaign.facebookInstagram.urgency.headline}\n\nPrimary Text: ${
                                      facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.primaryText :
                                      facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.primaryText :
                                      facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.primaryText :
                                      campaign.facebookInstagram.urgency.primaryText}`,
                          `fb-${facebookAngle}`
                        )}
                        className="flex items-center gap-1.5 px-3 py-1 bg-slate-850 hover:bg-slate-800 rounded text-xs text-slate-300 transition border border-slate-800"
                        id="copy-fb-copy-btn"
                      >
                        {copiedText === `fb-${facebookAngle}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        Copy Post Copy
                      </button>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                      <div>
                        <span className="text-[10px] font-mono tracking-wider text-indigo-400 uppercase block mb-1">Headline Copy</span>
                        <input
                          type="text"
                          value={facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.headline :
                                 facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.headline :
                                 facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.headline :
                                 campaign.facebookInstagram.urgency.headline}
                          onChange={(e) => updateCreativeField(['facebookInstagram', `${facebookAngle}Focused`, 'headline'], e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-100 p-2 focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>

                      <div>
                        <span className="text-[10px] font-mono tracking-wider text-indigo-400 uppercase block mb-1">CTA Phrase</span>
                        <input
                          type="text"
                          value={facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.cta :
                                 facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.cta :
                                 facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.cta :
                                 campaign.facebookInstagram.urgency.cta}
                          onChange={(e) => updateCreativeField(['facebookInstagram', `${facebookAngle}Focused`, 'cta'], e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-100 p-2 focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>

                      <div className="border-t border-slate-900 pt-3">
                        <span className="text-[10px] font-mono tracking-wider text-indigo-400 uppercase block mb-1">Target Visual Concept Description</span>
                        <p className="text-xs text-slate-300 bg-slate-900/50 p-2.5 rounded border border-slate-900 italic">
                          "{facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.visualDescription :
                            facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.visualDescription :
                            facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.visualDescription :
                            campaign.facebookInstagram.urgency.visualDescription}"
                        </p>
                      </div>

                      <div className="pt-2">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-mono tracking-wider text-indigo-400 uppercase">AI Image Generator Prompt</span>
                          <button
                            onClick={() => handleCopy(
                              facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.imagePrompt :
                              facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.imagePrompt :
                              facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.imagePrompt :
                              campaign.facebookInstagram.urgency.imagePrompt,
                              `fb-prompt-${facebookAngle}`
                            )}
                            className="text-[10px] text-indigo-400 hover:underline flex items-center gap-1"
                            id="copy-fb-prompt-btn"
                          >
                            {copiedText === `fb-prompt-${facebookAngle}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            Copy Prompt
                          </button>
                        </div>
                        <textarea
                          readOnly
                          value={facebookAngle === 'problem' ? campaign.facebookInstagram.problemFocused.imagePrompt :
                                 facebookAngle === 'benefit' ? campaign.facebookInstagram.benefitFocused.imagePrompt :
                                 facebookAngle === 'social' ? campaign.facebookInstagram.socialProof.imagePrompt :
                                 campaign.facebookInstagram.urgency.imagePrompt}
                          className="w-full bg-slate-900 text-slate-400 p-2 rounded text-[11px] font-mono border border-slate-800/80 resize-none h-18"
                        />
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* 3. GOOGLE ADS TAB */}
            {activeTab === 'google' && (
              <div className="space-y-6" id="google-view">
                
                {/* Search ads vs Display ads switcher */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Google Search Ads Mockup */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400">Google Search ad (High intent keywords)</h4>
                    
                    <div className="bg-slate-950 rounded-lg border border-slate-800 p-4 space-y-3 font-sans shadow-2xl">
                      {/* Search Header breadcrumb */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                        <span>Ad</span>
                        <span>·</span>
                        <span className="hover:underline cursor-pointer">https://www.inhouse.ai/hr-spellcheck</span>
                        <span className="text-[10px]">▼</span>
                      </div>

                      {/* Editable Search Titles (3 Parts separated by |) */}
                      <div className="text-lg text-indigo-400 font-medium hover:underline cursor-pointer flex flex-wrap items-center gap-1 leading-tight">
                        <input
                          type="text"
                          value={campaign.googleAds.search.headlines[0] || ""}
                          onChange={(e) => {
                            const headlines = [...campaign.googleAds.search.headlines];
                            headlines[0] = e.target.value;
                            updateCreativeField(['googleAds', 'search', 'headlines'], headlines);
                          }}
                          className="bg-transparent border-0 focus:ring-1 focus:ring-indigo-500 rounded p-0 text-lg text-indigo-400 hover:bg-slate-900 w-auto font-medium"
                        />
                        <span> | </span>
                        <input
                          type="text"
                          value={campaign.googleAds.search.headlines[1] || ""}
                          onChange={(e) => {
                            const headlines = [...campaign.googleAds.search.headlines];
                            headlines[1] = e.target.value;
                            updateCreativeField(['googleAds', 'search', 'headlines'], headlines);
                          }}
                          className="bg-transparent border-0 focus:ring-1 focus:ring-indigo-500 rounded p-0 text-lg text-indigo-400 hover:bg-slate-900 w-auto font-medium"
                        />
                        <span> | </span>
                        <input
                          type="text"
                          value={campaign.googleAds.search.headlines[2] || ""}
                          onChange={(e) => {
                            const headlines = [...campaign.googleAds.search.headlines];
                            headlines[2] = e.target.value;
                            updateCreativeField(['googleAds', 'search', 'headlines'], headlines);
                          }}
                          className="bg-transparent border-0 focus:ring-1 focus:ring-indigo-500 rounded p-0 text-lg text-indigo-400 hover:bg-slate-900 w-auto font-medium"
                        />
                      </div>

                      {/* Google Search Description text */}
                      <div className="text-xs text-slate-300 leading-relaxed space-y-1">
                        <textarea
                          value={campaign.googleAds.search.descriptions[0] || ""}
                          onChange={(e) => {
                            const descriptions = [...campaign.googleAds.search.descriptions];
                            descriptions[0] = e.target.value;
                            updateCreativeField(['googleAds', 'search', 'descriptions'], descriptions);
                          }}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-indigo-500 rounded p-1 text-xs text-slate-300 leading-relaxed font-sans resize-y"
                          rows={2}
                        />
                        <textarea
                          value={campaign.googleAds.search.descriptions[1] || ""}
                          onChange={(e) => {
                            const descriptions = [...campaign.googleAds.search.descriptions];
                            descriptions[1] = e.target.value;
                            updateCreativeField(['googleAds', 'search', 'descriptions'], descriptions);
                          }}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-indigo-500 rounded p-1 text-xs text-slate-300 leading-relaxed font-sans resize-y"
                          rows={2}
                        />
                      </div>

                      {/* Ad Extensions */}
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-900 text-[11px] text-indigo-400 font-semibold">
                        <span className="hover:underline cursor-pointer">➜ Free Legal Audit Calculator</span>
                        <span className="hover:underline cursor-pointer">➜ Avoid Dismissal Liabilities</span>
                        <span className="hover:underline cursor-pointer">➜ Case Studies: Mid-Market Success</span>
                        <span className="hover:underline cursor-pointer">➜ Schedule 15-Min Briefing</span>
                      </div>
                    </div>

                    {/* Google Keywords */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">Recommended Google Ad Keywords</span>
                        <button
                          onClick={() => handleCopy(campaign.googleAds.search.keywords.join(', '), 'keywords')}
                          className="text-[10px] text-indigo-400 hover:underline flex items-center gap-1"
                          id="copy-keywords-btn"
                        >
                          {copiedText === 'keywords' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          Copy Keywords
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {campaign.googleAds.search.keywords.map((kw, idx) => (
                          <span key={idx} className="text-xs px-2.5 py-1 bg-slate-900 border border-slate-850 rounded text-slate-300 font-mono">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Google Display Ads Previews */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400">Google Display banner creatives</h4>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setGoogleDisplayIndex((prev) => (prev - 1 + campaign.googleAds.display.length) % campaign.googleAds.display.length)}
                          className="p-1 bg-slate-950 rounded border border-slate-850 hover:bg-slate-900"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-mono">{googleDisplayIndex + 1} / {campaign.googleAds.display.length}</span>
                        <button
                          onClick={() => setGoogleDisplayIndex((prev) => (prev + 1) % campaign.googleAds.display.length)}
                          className="p-1 bg-slate-950 rounded border border-slate-850 hover:bg-slate-900"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {campaign.googleAds.display[googleDisplayIndex] && (
                      <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                          <span className="text-xs font-bold text-indigo-400 font-mono">
                            📏 Size: {campaign.googleAds.display[googleDisplayIndex].dimension}
                          </span>
                        </div>

                        {/* Banner preview block */}
                        <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[180px] max-w-[320px] mx-auto shadow-inner">
                          {/* Compliance color indicator side bar */}
                          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500" />
                          
                          <div className="space-y-2 mt-2">
                            <h5 className="font-extrabold text-sm text-white max-w-[200px] leading-tight">
                              {campaign.googleAds.display[googleDisplayIndex].headline}
                            </h5>
                            <p className="text-[11px] text-slate-300 leading-relaxed max-w-[220px]">
                              {campaign.googleAds.display[googleDisplayIndex].body}
                            </p>
                          </div>

                          <div className="w-full flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800/60 pt-2.5 mt-2">
                            <span className="font-bold text-indigo-300">Inhouse AI</span>
                            <span className="bg-indigo-600 text-white text-[9px] px-2 py-0.5 rounded font-semibold tracking-wide">TRY FREE</span>
                          </div>
                        </div>

                        <div className="space-y-1 text-xs">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Display Visual Concept Brief</span>
                          <p className="text-slate-300 bg-slate-900/60 p-2.5 rounded border border-slate-900 italic leading-relaxed">
                            "{campaign.googleAds.display[googleDisplayIndex].visualConcept}"
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

            {/* 4. LINKEDIN ADS TAB */}
            {activeTab === 'linkedin' && (
              <div className="space-y-6" id="linkedin-view">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* LinkedIn Single Image Ad Mockup */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400">LinkedIn Single Image Ad (Sponsored Content)</h4>
                    
                    <div className="bg-slate-950 rounded-lg border border-slate-800 text-slate-200 text-xs max-w-[420px] mx-auto shadow-2xl overflow-hidden font-sans">
                      {/* LinkedIn Header */}
                      <div className="p-3.5 flex items-center gap-2 border-b border-slate-900">
                        <div className="w-9 h-9 rounded bg-indigo-900/80 border border-indigo-700 flex items-center justify-center font-bold text-white text-base">
                          In
                        </div>
                        <div>
                          <div className="font-bold text-xs text-white hover:underline cursor-pointer flex items-center gap-1">
                            Inhouse: Enterprise HR Compliance
                            <span className="text-[9px] text-slate-400 font-normal">· 1st</span>
                          </div>
                          <div className="text-[10px] text-slate-400">Sponsored B2B Content</div>
                        </div>
                      </div>

                      {/* Intro text (Direct editable!) */}
                      <div className="p-3.5 leading-relaxed">
                        <textarea
                          value={campaign.linkedIn.singleImage.primaryText}
                          onChange={(e) => updateCreativeField(['linkedIn', 'singleImage', 'primaryText'], e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-indigo-500 rounded p-1 text-xs text-slate-300 leading-relaxed font-sans resize-y"
                          rows={5}
                        />
                      </div>

                      {/* Display image mockup */}
                      <div className="bg-slate-900 border-y border-slate-900 relative aspect-video flex flex-col justify-center items-center p-4">
                        <div className="absolute inset-0 bg-indigo-950/20" />
                        <div className="relative z-10 text-center space-y-2">
                          <Users className="w-10 h-10 text-indigo-400 mx-auto" />
                          <h5 className="font-extrabold text-sm text-white max-w-[240px]">
                            {campaign.linkedIn.singleImage.headline}
                          </h5>
                          <span className="inline-block text-[9px] font-mono px-2 py-0.5 bg-indigo-950 border border-indigo-900 text-indigo-300 rounded uppercase">
                            HR EXECUTIVE DASHBOARD
                          </span>
                        </div>
                      </div>

                      {/* LinkedIn Footer with CTA */}
                      <div className="p-3 bg-slate-900/80 flex justify-between items-center gap-3">
                        <div>
                          <div className="font-bold text-[11px] text-white">Inhouse AI Legal Spellchecker</div>
                          <div className="text-[10px] text-slate-400">inhouse.ai/free-trial</div>
                        </div>
                        <button className="border border-indigo-500 hover:bg-indigo-600/10 text-indigo-300 font-semibold text-xs px-3 py-1.5 rounded transition select-none">
                          {campaign.linkedIn.singleImage.cta}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* LinkedIn Carousel Slider Mockup */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400">LinkedIn Carousel Ad (Product Features walk)</h4>
                    
                    <div className="bg-slate-950 rounded-lg border border-slate-800 p-4 space-y-4 shadow-2xl max-w-[420px] mx-auto">
                      <p className="text-xs text-slate-300 italic leading-relaxed">
                        "{campaign.linkedIn.carousel.introText}"
                      </p>

                      {/* Active Sliding card */}
                      <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 min-h-[220px] flex flex-col justify-between relative shadow-inner">
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-mono text-indigo-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-850 uppercase tracking-wider">
                            Slide {linkedinSlideIndex + 1} of {campaign.linkedIn.carousel.slides.length}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">Feature highlight</span>
                        </div>

                        {campaign.linkedIn.carousel.slides[linkedinSlideIndex] && (
                          <div className="my-4 space-y-2 text-center">
                            <h5 className="font-extrabold text-sm text-white">
                              {campaign.linkedIn.carousel.slides[linkedinSlideIndex].title}
                            </h5>
                            <p className="text-xs text-slate-300 leading-relaxed max-w-[280px] mx-auto">
                              {campaign.linkedIn.carousel.slides[linkedinSlideIndex].description}
                            </p>
                          </div>
                        )}

                        {/* Interactive dots and sliders */}
                        <div className="flex justify-between items-center pt-2.5 border-t border-slate-800/60 text-xs">
                          <button
                            onClick={() => setLinkedinSlideIndex((prev) => (prev - 1 + campaign.linkedIn.carousel.slides.length) % campaign.linkedIn.carousel.slides.length)}
                            className="text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
                          >
                            ◀ Prev Slide
                          </button>
                          
                          <div className="flex gap-1.5">
                            {campaign.linkedIn.carousel.slides.map((_, i) => (
                              <span key={i} className={`w-1.5 h-1.5 rounded-full ${linkedinSlideIndex === i ? 'bg-indigo-500' : 'bg-slate-800'}`} />
                            ))}
                          </div>

                          <button
                            onClick={() => setLinkedinSlideIndex((prev) => (prev + 1) % campaign.linkedIn.carousel.slides.length)}
                            className="text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
                          >
                            Next Slide ▶
                          </button>
                        </div>
                      </div>

                      {/* Creative slides prompt panel */}
                      {campaign.linkedIn.carousel.slides[linkedinSlideIndex] && (
                        <div className="space-y-1 border-t border-slate-900 pt-3">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">Slide {linkedinSlideIndex + 1} Graphic Asset Prompt</span>
                          <p className="text-xs text-slate-400 bg-slate-900/60 p-2 rounded italic">
                            "{campaign.linkedIn.carousel.slides[linkedinSlideIndex].visualConcept}"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* 5. VIDEO AD SCRIPTS TAB */}
            {activeTab === 'video' && (
              <div className="space-y-6" id="video-view">
                
                {/* Script selector */}
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <div className="flex gap-2">
                    {campaign.videoScripts.map((v, idx) => (
                      <button
                        key={idx}
                        onClick={() => setVideoScriptIndex(idx)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${videoScriptIndex === idx ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'}`}
                      >
                        🎬 Script {idx + 1}: {v.title} ({v.durationSeconds}s)
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handleCopy(
                      campaign.videoScripts[videoScriptIndex]?.scenes.map(s => `Scene ${s.sceneNumber} (${s.durationSeconds}s)\nVisual: ${s.visualDescription}\nAudio/Voiceover: ${s.voiceover}`).join('\n\n') || '',
                      `video-${videoScriptIndex}`
                    )}
                    className="flex items-center gap-1.5 px-3 py-1 bg-slate-850 hover:bg-slate-800 rounded text-xs text-slate-300 transition border border-slate-800"
                    id="copy-video-script-btn"
                  >
                    {copiedText === `video-${videoScriptIndex}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    Copy Full Script
                  </button>
                </div>

                {/* Video Storyboard Display */}
                {campaign.videoScripts[videoScriptIndex] && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs text-slate-400 bg-slate-950 p-3 rounded-lg border border-slate-850">
                      <span>🎬 Video Project: <strong className="text-white font-medium">{campaign.videoScripts[videoScriptIndex].title}</strong></span>
                      <span>⏱ Total duration: <strong className="text-white font-medium">{campaign.videoScripts[videoScriptIndex].durationSeconds}s</strong></span>
                      <span>🎯 Core CTA: <strong className="text-indigo-400 font-mono">{campaign.videoScripts[videoScriptIndex].cta}</strong></span>
                    </div>

                    <div className="space-y-4" id="scenes-list">
                      {campaign.videoScripts[videoScriptIndex].scenes.map((scene, idx) => (
                        <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-850 hover:border-slate-800 transition">
                          
                          {/* Scene Metadata col */}
                          <div className="md:col-span-2 flex md:flex-col justify-between md:justify-center items-center text-center border-b md:border-b-0 md:border-r border-slate-900 pb-2 md:pb-0 md:pr-4">
                            <div>
                              <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase block">Scene</span>
                              <strong className="text-lg text-white font-mono">0{scene.sceneNumber}</strong>
                            </div>
                            <div className="mt-1 md:mt-2">
                              <span className="text-[9px] font-mono px-2 py-0.5 bg-indigo-950 border border-indigo-900 text-indigo-300 rounded font-semibold">
                                {scene.durationSeconds} Seconds
                              </span>
                            </div>
                          </div>

                          {/* Visual / Director Directions */}
                          <div className="md:col-span-5 space-y-1.5">
                            <span className="text-[10px] font-mono tracking-wider text-indigo-400 uppercase flex items-center gap-1">
                              📺 Visual / Storyboard Concept
                            </span>
                            <p className="text-xs text-slate-300 leading-relaxed italic">
                              "{scene.visualDescription}"
                            </p>
                          </div>

                          {/* Voiceover & Dialogue */}
                          <div className="md:col-span-5 space-y-1.5">
                            <span className="text-[10px] font-mono tracking-wider text-indigo-400 uppercase flex items-center gap-1">
                              🗣️ Voiceover / Audio Script
                            </span>
                            <p className="text-xs text-slate-200 leading-relaxed font-sans font-medium bg-slate-900/50 p-2.5 rounded border border-slate-900">
                              {scene.voiceover}
                            </p>
                          </div>

                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* 6. RETARGETING HUB TAB */}
            {activeTab === 'retargeting' && (
              <div className="space-y-6" id="retargeting-view">
                
                <div className="bg-gradient-to-r from-amber-950/20 to-slate-900 p-5 rounded-xl border border-slate-800/80 mb-6">
                  <div className="flex items-center gap-2 text-amber-400 mb-2">
                    <Layers className="w-5 h-5" />
                    <span className="font-bold text-xs uppercase tracking-wider">Mid-funnel Acquisition</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5">High Conversion Retargeting Strategy</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Most B2B HR decision-makers won't buy on the first visit because legal tech review involves multiple stakeholders. These ad copy bundles target high-intent abandoned visitors and newsletter leads with targeted soft incentives.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Visitor Abandonment Card */}
                  <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-indigo-400" />
                        <h4 className="font-bold text-sm text-white">Abandoned Site Visitors</h4>
                      </div>
                      <span className="text-[9px] font-mono bg-red-950 border border-red-900 text-red-400 px-1.5 py-0.5 rounded">High Intention</span>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block mb-1">Headline Copy</span>
                        <input
                          type="text"
                          value={campaign.retargeting.abandonedVisitors.headline}
                          onChange={(e) => updateCreativeField(['retargeting', 'abandonedVisitors', 'headline'], e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-100 p-2"
                        />
                      </div>

                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block mb-1">Ad Copy Body</span>
                        <textarea
                          value={campaign.retargeting.abandonedVisitors.primaryText}
                          onChange={(e) => updateCreativeField(['retargeting', 'abandonedVisitors', 'primaryText'], e.target.value)}
                          className="w-full h-24 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 p-2.5 font-sans leading-relaxed resize-y"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                        <span className="text-[10px] font-mono text-slate-500">CTA: <strong>{campaign.retargeting.abandonedVisitors.cta}</strong></span>
                        <button
                          onClick={() => handleCopy(
                            `Headline: ${campaign.retargeting.abandonedVisitors.headline}\nCopy: ${campaign.retargeting.abandonedVisitors.primaryText}`,
                            'retarget-visitors'
                          )}
                          className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1"
                        >
                          {copiedText === 'retarget-visitors' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          Copy Copy
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Email Subscriber Lead Incentive Card */}
                  <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-indigo-400" />
                        <h4 className="font-bold text-sm text-white">Email Subscriber Retargeting</h4>
                      </div>
                      <span className="text-[9px] font-mono bg-indigo-950 border border-indigo-900 text-indigo-400 px-1.5 py-0.5 rounded">Warm Lead</span>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block mb-1">Subscriber Incentive Unlock</span>
                        <input
                          type="text"
                          value={campaign.retargeting.emailSubscribers.incentive}
                          onChange={(e) => updateCreativeField(['retargeting', 'emailSubscribers', 'incentive'], e.target.value)}
                          className="w-full bg-slate-900 border border-amber-800/40 rounded-lg text-xs font-semibold text-amber-300 p-2 bg-amber-950/20"
                        />
                      </div>

                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block mb-1">Headline Copy</span>
                        <input
                          type="text"
                          value={campaign.retargeting.emailSubscribers.headline}
                          onChange={(e) => updateCreativeField(['retargeting', 'emailSubscribers', 'headline'], e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-100 p-2"
                        />
                      </div>

                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block mb-1">Ad Copy Body</span>
                        <textarea
                          value={campaign.retargeting.emailSubscribers.primaryText}
                          onChange={(e) => updateCreativeField(['retargeting', 'emailSubscribers', 'primaryText'], e.target.value)}
                          className="w-full h-24 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 p-2.5 font-sans leading-relaxed resize-y"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                        <span className="text-[10px] font-mono text-slate-500">CTA: <strong>{campaign.retargeting.emailSubscribers.cta}</strong></span>
                        <button
                          onClick={() => handleCopy(
                            `Incentive: ${campaign.retargeting.emailSubscribers.incentive}\nHeadline: ${campaign.retargeting.emailSubscribers.headline}\nCopy: ${campaign.retargeting.emailSubscribers.primaryText}`,
                            'retarget-subscribers'
                          )}
                          className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1"
                        >
                          {copiedText === 'retarget-subscribers' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          Copy Copy
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* 7. TESTING VARIATIONS TAB */}
            {activeTab === 'testing' && (
              <div className="space-y-6" id="testing-view">
                
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">A/B Testing Creative Matrix (Multi-angle variants)</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {campaign.testingVariations.map((variant, idx) => (
                    <div key={idx} className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4 shadow-xl hover:border-slate-700 transition">
                      <div className="flex justify-between items-start border-b border-slate-900 pb-2">
                        <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">
                          Matrix ID: {variant.id}
                        </span>
                        <span className="text-[10px] font-mono bg-indigo-950 px-2 py-0.5 rounded text-indigo-300 border border-indigo-900/60">
                          {variant.angle}
                        </span>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div>
                          <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Headline Variant</span>
                          <p className="text-xs font-bold text-white leading-snug">
                            "{variant.headline}"
                          </p>
                        </div>

                        <div>
                          <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Creative Graphic Concept</span>
                          <p className="text-[11px] text-slate-300 leading-relaxed italic">
                            "{variant.imageConcept}"
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-900 flex justify-between items-center">
                          <span className="text-[10px] text-slate-400">CTA: <strong className="text-white font-medium">{variant.cta}</strong></span>
                          <button
                            onClick={() => handleCopy(
                              `Angle: ${variant.angle}\nHeadline: ${variant.headline}\nGraphic Concept: ${variant.imageConcept}\nCTA: ${variant.cta}`,
                              `test-${variant.id}`
                            )}
                            className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
                            id="copy-variant-btn"
                          >
                            {copiedText === `test-${variant.id}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            Copy Variant
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* 8. EXECUTION ROADMAP TAB */}
            {activeTab === 'execution' && (
              <div className="space-y-6" id="execution-view">
                
                <div className="bg-gradient-to-r from-emerald-950/20 to-slate-900 p-5 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-emerald-400 mb-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-bold text-xs uppercase tracking-wider">Pre-Launch Checklist</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">Execution Roadmap & Partnerships</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Organic outreach and strategic partnerships backstop paid acquisition campaigns. Review and complete these vetted steps to trigger growth velocity.
                  </p>
                </div>

                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                    <h4 className="font-bold text-sm text-white">Ad Deployment Roadmap Checklist</h4>
                    <span className="text-[11px] font-mono text-slate-400">
                      Completed: {Object.values(checkedPlanSteps).filter(Boolean).length} / {campaign.executionPlan.length}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {campaign.executionPlan.map((step, idx) => (
                      <div
                        key={idx}
                        onClick={() => setCheckedPlanSteps(prev => ({ ...prev, [idx]: !prev[idx] }))}
                        className="flex gap-3.5 p-3 rounded-lg bg-slate-900/40 border border-slate-900 hover:border-slate-800 cursor-pointer transition select-none items-start"
                      >
                        <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 transition ${checkedPlanSteps[idx] ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-700 bg-slate-950'}`}>
                          {checkedPlanSteps[idx] && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div className="text-xs leading-relaxed">
                          <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider block mb-0.5">Phase 0{idx+1} Strategy</span>
                          <span className={checkedPlanSteps[idx] ? 'text-slate-500 line-through' : 'text-slate-200 font-medium'}>
                            {step}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Footer of Preview Suite */}
          <footer className="bg-slate-950 border-t border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500" id="workspace-footer">
            <div className="flex items-center gap-1.5 font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Full-Stack Core Node Ready</span>
            </div>
            <div>
              <span>Inhouse Ad Package Pro · Built in AI Studio</span>
            </div>
          </footer>

        </section>

      </main>

    </div>
  );
}
