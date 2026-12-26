/**
 * Landing page copy for /start/, one set per path.
 * Copy comes from content/start.md, word for word (T-034).
 * The form itself (fields, consent lines, messages) is in ./enquiry.ts.
 */
import type { EnquiryPath } from './enquiry';

type Step = { title: string; text: string };
type Check = { label: string; big: string; text: string };
type Fact = { title: string; text: string };
type Question = { question: string; answer: string };

export type LandingCopy = {
  tag: string;
  tab: string;
  headline: string;
  headlineAccent: string;
  sub: string;
  cta: string;
  figureLabel: string;
  figure: string;
  figureNote: string;
  caveat: string;
  source: string;
  steps: readonly Step[];
  fitTag: string;
  fitTitle: string;
  fit: readonly Check[];
  fitNote: string;
  facts: readonly Fact[];
  questions: readonly Question[];
  formTitle: string;
  formSub: string;
};

export const landingBrand = 'Dataceam · Data licensing';
export const landingReassurance =
  'Free. Takes about two minutes. I reply personally.';
export const landingSignature =
  'Syed Jawad - Authorized Channel Partner | Independent Contractor';
export const tabsLabel = 'Which describes you?';

export const landing: Record<EnquiryPath, LandingCopy> = {
  company: {
    tag: 'For company owners',
    tab: 'I own a company',
    headline: 'Is your data worth',
    headlineAccent: 'up to $4 million?',
    sub: 'AI companies pay to license the records a business builds up over years. Three quick checks tell you if yours could qualify.',
    cta: 'Check if my company fits',
    figureLabel: 'Up to',
    figure: '$4,000,000',
    figureNote: "by licensing your company's data",
    caveat: 'Up to $4M applies to the largest datasets',
    source: 'Estimates published by AI data buyers. Not a promise of payment.',
    steps: [
      {
        title: 'Answer a few questions',
        text: 'Tell me about your company below. No files, no data samples, no passwords.',
      },
      {
        title: 'Your details are shared',
        text: 'I check your answers and share your company details with the AI company.',
      },
      {
        title: 'The AI company contacts you',
        text: 'If it sees a fit, it reaches out and sets up a meeting with you to discuss further. You decide from there.',
      },
    ],
    fitTag: 'Who qualifies',
    fitTitle: 'Three checks',
    fit: [
      {
        label: 'Check 1 · Your team',
        big: 'Around 30+ staff',
        text: 'Bigger teams leave more work records behind. Smaller teams with code, designs, audio, video or a game can still be worth a look.',
      },
      {
        label: 'Check 2 · Your trail',
        big: 'Years of records',
        text: 'Tickets, documents, code, designs and conversations in the tools you already use. That trail is what they pay to license.',
      },
      {
        label: 'Check 3 · Your rights',
        big: 'Owned by you',
        text: "The records belong to your company, not to your clients. Not sure? Say so on the form and I'll help you check.",
      },
    ],
    fitNote: 'Running, closing down or already closed: all three can qualify.',
    facts: [
      {
        title: 'You pay nothing',
        text: 'No fee, now or later, and nothing is deducted from what the buyer pays you.',
      },
      {
        title: 'No data changes hands here',
        text: 'The form asks about your company only. The buyer reviews records later, under its own agreement with you.',
      },
      {
        title: 'You decide',
        text: 'Checking the fit commits you to nothing. The buyer alone decides whether to make an offer.',
      },
      {
        title: 'What happens next',
        text: 'Once you send the form below, your details are shared with the AI company. If it sees a fit, it contacts you and sets up a meeting to discuss further.',
      },
    ],
    questions: [
      {
        question: 'What is data licensing?',
        answer:
          'An AI company pays for permission to use your business records to train its systems. You keep your business and your records.',
      },
      {
        question: 'How much could a company receive?',
        answer:
          'It depends on the size and kind of records. Buyers publish estimates that reach $4 million for the largest datasets. Many companies will see far less, or no offer.',
      },
      {
        question: 'Is private information protected?',
        answer:
          'The buyer explains how personal and client information is handled before any records are shared. You see its terms first and can say no.',
      },
      {
        question: 'Does it cost anything?',
        answer:
          'No. There is no fee at any stage, and nothing is deducted from what the buyer pays you.',
      },
    ],
    formTitle: "Tell me a little, and I'll tell you if there's a fit",
    formSub: "It's free, and no data changes hands.",
  },
  partner: {
    tag: 'For referral partners',
    tab: 'I know a company',
    headline: 'Know a business owner?',
    headlineAccent: 'Referral rewards of $50,000+',
    sub: 'AI companies cannot find every business with useful records, so they reward the people who make the introduction.',
    cta: 'Tell me about yourself',
    figureLabel: 'Published referral reward',
    figure: '$50,000+',
    figureNote: 'or more, on qualifying deals',
    caveat: 'Paid only when a qualifying deal closes',
    source: "From the programme's published terms. Not a promise of income.",
    steps: [
      {
        title: 'Know an owner',
        text: 'A real relationship with someone who owns or runs a company.',
      },
      {
        title: 'Explain the idea',
        text: 'AI companies pay to license business records. I send you what to say.',
      },
      {
        title: 'Make the introduction',
        text: 'The buyer reviews the company and decides. If the company signs and delivers, the programme pays the reward under its own terms.',
      },
    ],
    fitTag: 'Who fits',
    fitTitle: 'The companies they look for',
    fit: [
      {
        label: 'Company profile',
        big: 'Around 30+ staff',
        text: 'Software, game studios, agencies, manufacturing, logistics and professional services are strong sectors.',
      },
      {
        label: 'Their trail',
        big: 'Years of records',
        text: 'Tickets, documents, code and designs that the company owns, built up over years of real work.',
      },
      {
        label: 'Your part',
        big: 'A real introduction',
        text: 'This suits consultants, brokers, advisers, agency owners, founders, investors and liquidators.',
      },
    ],
    fitNote: 'You see the full programme terms before you sign up.',
    facts: [
      {
        title: 'Joining costs nothing',
        text: 'No fee to join, ever, and nothing to buy.',
      },
      {
        title: 'No income promise',
        text: 'Most introductions do not become deals, and the buyer alone decides.',
      },
      {
        title: 'Paid by the programme',
        text: "Rewards come from the programme, on top of the company's payment, never out of it.",
      },
      {
        title: 'Own a company yourself?',
        text: 'You can license its data too. Published estimates reach $4 million for the largest datasets. Switch to "I own a company" at the top.',
      },
    ],
    questions: [
      {
        question: 'What does referring involve?',
        answer:
          'You sign up to a referral programme through a link I send you, then introduce companies you know. The buyer handles everything after that.',
      },
      {
        question: 'When is a reward paid?',
        answer:
          'Only after a company you introduced signs a qualifying deal and delivers its records, under the terms the programme publishes.',
      },
      {
        question: 'Do I need to name a company now?',
        answer:
          'No. The form only asks about you and the industries where you know owners.',
      },
      {
        question: 'How much can a referral pay?',
        answer:
          'The published reward starts at $50,000 on a qualifying deal and rises with the size of the deal. It is paid only when a deal closes.',
      },
    ],
    formTitle: "Tell me about yourself, and I'll send the details",
    formSub:
      'I reply personally with how the programme works and a sign-up link.',
  },
};
