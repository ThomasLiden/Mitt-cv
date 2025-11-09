// Allt innehåll och data för CV-sidan
// Redigera denna fil för att uppdatera namn, text, projekt, länkar etc.

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
}

export interface Skill {
  name: string;
  category: 'language' | 'tool' | 'focus';
}

export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  type: 'education' | 'experience' | 'project';
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
}

export const content = {
  // Personlig information 
  personal: {
    name: 'Thomas Lidén',
    role: 'Systemutvecklare inom digitala tjänster',
    tagline: 'Bygger moderna, användarcentrerade webblösningar',
    bio: 'Examen inom Digitala Tjänster vid Högskolan Dalarna med fokus på webbutveckling, användarvänlighet och cybersäkerhet. Efter flera år som kökschef har jag utvecklat starka färdigheter inom problemlösning, planering och teamledning. Nu är jag dock inriktad på en karriär inom IT, där jag har ett speciellt intresse för webbutveckling, databaser och cybersäkerhet.',
  },

  // Kontaktinformation 
  contact: {
    email: 'Thomasliden9@gmail.com',
    github: 'https://github.com/ThomasLiden',
    linkedin: 'https://linkedin.com/in/yourusername', // Uppdatera med din LinkedIn-profil
    cvDownloadUrl: '#', // Länk till din PDF-CV
    phone: '0708436865',
  } as ContactInfo & { phone?: string },

  // Färdigheter - ÄNDRA/UTÖKA HÄR
  skills: {
    languages: [
      { name: 'HTML', category: 'language' as const },
      { name: 'CSS', category: 'language' as const },
      { name: 'JavaScript', category: 'language' as const },
      { name: 'TypeScript', category: 'language' as const },
      { name: 'React', category: 'language' as const },
      { name: 'Vue', category: 'language' as const },
      { name: 'React Native', category: 'language' as const },
      { name: 'Python', category: 'language' as const },
      { name: 'SQL', category: 'language' as const },
      { name: 'MySQL', category: 'language' as const },
    ],
    tools: [
      { name: 'Git', category: 'tool' as const },
      { name: 'GitHub', category: 'tool' as const },
      { name: 'Figma', category: 'tool' as const },
      { name: 'WordPress', category: 'tool' as const },
      { name: 'Bootstrap', category: 'tool' as const },
      { name: 'Flask', category: 'tool' as const },
      { name: 'Expo', category: 'tool' as const },
    ],
    focus: [
      { name: 'Webbutveckling', category: 'focus' as const },
      { name: 'Användarvänlighet', category: 'focus' as const },
      { name: 'Cybersäkerhet', category: 'focus' as const },
      { name: 'Databaser', category: 'focus' as const },
      { name: 'Mobilutveckling', category: 'focus' as const },
      { name: 'Agila arbetsmetoder', category: 'focus' as const },
    ],
  },

  // Projekt - ÄNDRA/UTÖKA HÄR
  projects: [
    {
      id: '1',
      title: 'Träningsapp',
      description: 'Mobilapp byggd i React Native (Expo) och TypeScript. Användare kan skapa konto, logga gympass och se träningshistorik.',
      longDescription: 'En mobilapplikation för träningsloggning byggd med React Native och Expo. Appen inkluderar användarautentisering, möjlighet att logga gympass och se träningshistorik. På sikt planeras funktioner för AI-genererade träningsförslag som en egen "Personlig tränare". Projektet är pågående och utvecklas kontinuerligt.',
      techStack: ['React Native', 'TypeScript', 'Expo'],
      githubUrl: 'https://github.com/ThomasLiden/GymApp',
    },
  ] as Project[],

  // Utbildning & Erfarenhet - ÄNDRA/UTÖKA HÄR
  timeline: [
    {
      id: '1',
      title: 'Digitala Tjänster',
      organization: 'Högskolan Dalarna',
      period: 'Augusti 2023 – Juni 2025',
      description: 'Utbildningen omfattade frontend- och backendutveckling, cybersäkerhet, användarupplevelse och tillgänglighet, databashantering, IT-rätt med fokus på GDPR samt agila arbetsmetoder.',
      type: 'education' as const,
    },
    {
      id: '2',
      title: 'Extrajobb Kock',
      organization: 'Gurras',
      period: '2023 – Pågående',
      description: 'Effektiv problemlösning under högt tryck.',
      type: 'experience' as const,
    },
    {
      id: '3',
      title: 'Kökschef',
      organization: 'Svenssons Krogar - Åkanten',
      period: 'Juni 2023 – September 2023',
      description: 'Ledde och organiserade hela köksteamet, implementerade system för kostnadseffektiv drift och matsvinnsreducering.',
      type: 'experience' as const,
    },
    {
      id: '4',
      title: 'Souschef',
      organization: 'Svenssons Krogar - Saluhallen',
      period: 'Mars 2022 – April 2023',
      description: 'Logistikhantering för stora evenemang (50-600 gäster), planering av inköp och råvarulager, menysättning samt teamledning i större skala.',
      type: 'experience' as const,
    },
    {
      id: '5',
      title: 'Souschef',
      organization: 'Svenssons Krogar - Lillys',
      period: 'November 2018 – Februari 2022',
      description: 'Samarbete och teamledning i pressad miljö.',
      type: 'experience' as const,
    },
  ] as TimelineItem[],

  // Navigation
  navigation: {
    links: [
      { label: 'Hem', href: '#home' },
      { label: 'Om mig', href: '#about' },
      { label: 'Färdigheter', href: '#skills' },
      { label: 'Projekt', href: '#projects' },
      { label: 'Utbildning', href: '#timeline' },
      { label: 'Kontakt', href: '#contact' },
    ],
  },
};

