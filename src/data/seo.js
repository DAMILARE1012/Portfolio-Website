const siteUrl = 'https://damilareolatunji.com'
const siteName = 'Damilare Emmanuel Olatunji'
const titleSuffix = ` | ${siteName}`

export const seoPages = {
  home: {
    path: '/',
    title: `${siteName} | Research Associate (MLOps Engineer)`,
    description:
      'Damilare Emmanuel Olatunji is a Research Associate (MLOps Engineer) at Carnegie Mellon University Africa, building and deploying production AI/ML systems, GenAI pipelines, and cloud-native ML infrastructure.',
  },
  work: {
    path: '/work',
    title: `Selected Work${titleSuffix}`,
    description:
      'Production systems built end-to-end: an AI-generated music detection service, a real-time blockchain anomaly detection pipeline, and a cross-platform fraud prevention system.',
  },
  experience: {
    path: '/experience',
    title: `Experience${titleSuffix}`,
    description:
      'Professional experience across MLOps, generative AI, and production ML systems, including Carnegie Mellon University, KATAZA Technologies, and SongDis. M.Sc. in Engineering AI from Carnegie Mellon University.',
  },
  about: {
    path: '/about',
    title: `About${titleSuffix}`,
    description:
      'Research Associate (MLOps Engineer) based in Kigali, Rwanda. Technical skills, AWS and NVIDIA certifications, and honors including Black in AI and Deep Learning Indaba.',
  },
  contact: {
    path: '/contact',
    title: `Contact${titleSuffix}`,
    description: 'Get in touch with Damilare Emmanuel Olatunji — email, LinkedIn, GitHub, or send a message directly.',
  },
}

export const siteMeta = { siteUrl, siteName }
