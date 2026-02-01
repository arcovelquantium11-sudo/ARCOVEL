import { NavItem, PlatformFeature, ScienceStep, TeamMember } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Paradigm', href: '#paradigm' },
  { label: 'Platform', href: '#platform' },
  { label: 'Science', href: '#science' },
  { label: 'IP', href: '#ip' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    title: 'Rate-Matched Coherence',
    description: 'We treat motional narrowing as a design parameter, not a side effect. By tuning the bath interaction rates, we access the "Coherence Hill" at 310 K, where thermal noise averages out dephasing vectors rather than amplifying them.',
    keywords: ['Motional Narrowing', '310 K Operation', 'Bath Engineering'],
  },
  {
    title: 'The Bölke Protocol',
    description: 'Our proprietary fabrication methodology locks the sp²–sp³ interface through a rapid thermalization and quenching process. This creates phononic Bragg mirrors that effectively cage coherence within the active volume.',
    keywords: ['Interface Locking', 'Phononic Mirrors', 'Quenching'],
  },
  {
    title: 'Collective Supercoherence',
    description: 'Arcovel Quark utilizes dense NV centre arrays coupled symmetrically. This collective mode creates natural energy barriers against decoherence, allowing the system to maintain state stability orders of magnitude longer than single qubits.',
    keywords: ['NV Arrays', 'Symmetric Coupling', 'Robust State'],
  },
];

export const SCIENCE_STEPS: ScienceStep[] = [
  {
    number: '01',
    title: 'Temperature is a Rate',
    description: 'Heat is often misunderstood as pure disorder. In quantum dynamics, it acts primarily as a clock speed for dispersion. Higher temperature means faster bath fluctuations, not necessarily irreversible loss.',
  },
  {
    number: '02',
    title: 'Measurement is a Filter',
    description: 'The observer effect is bandwidth-dependent. By tuning the observation window, we can select which states are effectively stationary relative to the measurement apparatus.',
  },
  {
    number: '03',
    title: 'Motional Narrowing is the Target',
    description: 'When the environment fluctuates faster than the dephasing time, the errors average to zero. This is the same principle used in NMR, now applied to solid-state quantum systems.',
  },
  {
    number: '04',
    title: '310 K is the Operating Point',
    description: 'At room temperature, phonon scattering rates are high enough to trigger the narrowing effect, creating a "Coherence Hill" where stability actually improves with specific thermal activity.',
  },
];

export const TEAM_MEMBER: TeamMember = {
  name: 'Dr. P.W. Bölke',
  role: 'Chief Architect',
  bio: 'A pioneer in non-equilibrium thermodynamics with a background in fusion energy research. Dr. Bölke leads Arcovel’s engineering-first approach, translating theoretical boundary conditions into rugged, manufacturable quantum hardware.',
};
