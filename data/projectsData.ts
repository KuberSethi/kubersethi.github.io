export interface Project {
  title: string
  description: string
  meta?: string
  href?: string
}

const projectsData: Project[] = [
  {
    title: 'Starcraft II Machine Learning Bot',
    meta: 'PennApps XVII Hackathon',
    description:
      'Implemented reinforcement learning techniques in Python using DeepMind’s PySC2 framework to develop a self-learning bot for Starcraft II.',
    href: 'https://github.com/KuberSethi',
  },
  {
    title: 'Swoltrition',
    meta: 'PennApps XV Hackathon',
    description:
      'Developed an Alexa skill using Python allowing users to retrieve nutritional information for a food, and track macronutrient intake via the USDA FoodData API.',
    href: 'https://github.com/KuberSethi',
  },
  {
    title: 'Starcraft: Brood War AI',
    meta: 'Best Hack CodeDay Fall 2015',
    description: 'A non-cheating AI playing as the Zerg race.',
    href: 'https://github.com/KuberSethi',
  },
  {
    title: 'Graid',
    meta: '2015',
    description:
      'Attempted to create a startup that would eliminate the need for expensive testing forms.',
  },
  {
    title: 'DefHacks()PlaysPokemon Workshop',
    meta: 'DefHacks() 2015',
    description:
      'Taught students how to control Pokemon Yellow in Twitch IRC chat using Java and Twitch API.',
  },
  {
    title: 'Assault on Athira',
    meta: 'CodeDay 2014',
    description: 'Custom designed Arma 3 mission with C++ scripts and dynamic AI responses.',
  },
]

export default projectsData
