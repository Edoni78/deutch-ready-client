import { LandingContent } from '../api/landing.api';

export const heroCopy = {
  eyebrow: 'DeutschReady',
  headline: 'Be ready for real German call center interviews.',
  subheadline: 'Not a course. A practical interview and call training system built for serious applicants.',
  primaryCtaLabel: 'Start training',
  secondaryCtaLabel: 'See how it works',
};

export const problemCopy = {
  title: 'Most candidates fail German call center interviews.',
  points: [
    'Not because of grammar mistakes.',
    'Not because they are not intelligent enough.',
    'But because they never practiced real interview and call situations.',
  ],
};

export const solutionCopy = {
  title: 'DeutschReady prepares you for real interviews and real calls.',
  bullets: [
    'Guided Selbstvorstellung training tailored to call center roles.',
    'Structured answers for the questions recruiters actually ask.',
    'Roleplays for real incoming and outgoing call scenarios.',
    'Feedback loops so you improve before the real interview.',
  ],
};

export const howItWorksCopy = {
  title: 'How DeutschReady works',
  steps: [
    'Answer a few questions about your German level and target role.',
    'Follow structured interview training modules in short, focused blocks.',
    'Practice real call scenarios and get concrete response patterns.',
    'Repeat until your answers feel natural – then book real interviews.',
  ],
};

export const learnCopy = {
  title: 'What you will learn',
  items: [
    'How to structure a professional Selbstvorstellung in German.',
    'Key phrases and patterns for professional call openings and closings.',
    'How to keep control of a call – even with difficult clients.',
    'How to stay calm, sound confident, and recover after mistakes.',
  ],
};

export const audienceCopy = {
  title: 'Who DeutschReady is for',
  items: [
    'People applying for German-speaking call center or support roles.',
    'Candidates between B1 and C1 who can speak but lack call confidence.',
    'People with or without prior call center experience.',
    'Serious applicants who want to prepare before sending CVs.',
  ],
};

export const notForCopy = {
  title: 'What DeutschReady is not',
  items: [
    'Not a traditional language school.',
    'Not grammar-heavy lessons or theory lectures.',
    'Not a job placement agency or guarantee for a contract.',
    'Not unrealistic promises – only serious preparation work.',
  ],
};

export const finalCtaCopy = {
  headline: 'Train before the interview. Not during it.',
  note: 'DeutschReady is for people who treat preparation as seriously as the job itself.',
  primaryCtaLabel: 'Start training',
};

export const defaultLandingContent: LandingContent = {
  heroHeadline: heroCopy.headline,
  heroSubheadline: heroCopy.subheadline,
  heroPrimaryCtaLabel: heroCopy.primaryCtaLabel,
  problemPoints: problemCopy.points,
  solutionBullets: solutionCopy.bullets,
  howItWorksSteps: howItWorksCopy.steps,
  learnItems: learnCopy.items,
  audienceItems: audienceCopy.items,
  notForItems: notForCopy.items,
  finalCtaHeadline: finalCtaCopy.headline,
  finalCtaNote: finalCtaCopy.note,
};

