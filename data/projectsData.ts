export interface Project {
  title: string
  description: string
  meta?: string
  tags?: string[]
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'Starcraft II Machine Learning Bot',
    meta: 'PennApps XVII Hackathon',
    description:
      'Implemented reinforcement learning techniques in Python using DeepMind’s PySC2 framework to develop a self-learning bot for StarCraft II capable of different strategies.',
    tags: ['Python', 'PySC2', 'Reinforcement Learning'],
    href: 'https://github.com/KuberSethi',
  },
  {
    title: 'Swoltrition',
    meta: 'PennApps XV Hackathon',
    description:
      'Developed an Alexa skill using Python allowing users to retrieve nutritional information for a food and track macronutrient intake via the USDA FoodData API.',
    tags: ['Python', 'Flask', 'Alexa SDK', 'USDA API'],
    href: 'https://github.com/KuberSethi',
  },
  {
    title: 'Starcraft: Brood War AI',
    meta: 'Best Hack · CodeDay Fall 2015',
    description:
      'A non-cheating AI playing as the Zerg race that reacts at human-like speed and counters player builds using the Brood War API.',
    tags: ['Java', 'Brood War API', 'Game AI'],
    href: 'https://github.com/KuberSethi',
  },
  {
    title: 'Graid',
    meta: '2015',
    description:
      'Attempted to create a startup that would eliminate the need for expensive standardized testing forms.',
    tags: ['Startup', 'EdTech'],
  },
  {
    title: 'DefHacks()PlaysPokemon Workshop',
    meta: 'DefHacks() 2015',
    description:
      'Taught students how to control Pokémon Yellow in Twitch IRC chat using Java and the Twitch API.',
    tags: ['Java', 'Twitch API', 'Workshop'],
  },
  {
    title: 'Assault on Athira',
    meta: 'CodeDay 2014',
    description: 'Custom-designed Arma 3 mission with C++ scripts and dynamic AI responses.',
    tags: ['C++', 'Arma 3', 'Scripting'],
  },
  {
    title: 'kubersethi.com',
    meta: 'Started 2015 · Redesigned 2026',
    description:
      'Personal website and broadsheet blog built with Next.js, React, TypeScript, MDX, and Tufte-inspired paper typography.',
    tags: ['TypeScript', 'React', 'Next.js', 'MDX'],
    href: 'https://github.com/KuberSethi/kubersethi.github.io',
  },
]

export default projectsData
