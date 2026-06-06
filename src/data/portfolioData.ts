import type { PortfolioContent } from '../types/portfolio';

export const portfolioData: PortfolioContent = {
  profile: {
    name: 'William Abou Charaf',
    title: 'Game Developer',
    intro:
      'I build games across multiple engines, platforms, and gameplay systems - from prototypes and playable ads to simulation and resource-management games.',
  },
  aboutText:
    "I'm a game developer focused on gameplay systems, simulation, tools, and making ideas playable quickly. I enjoy building clean systems that support fun player decisions.",
  email: 'your.email@example.com',
  contactLinks: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Resume', href: '#' },
  ],
  skills: [
    {
      id: 'gameplay-programming',
      name: 'Gameplay Programming',
      summary: 'Core loop scripting, moment-to-moment interactions, and responsive mechanics.',
    },
    {
      id: 'systems-design',
      name: 'Systems Design',
      summary: 'Interconnected progression, economy, and balancing-focused mechanics.',
    },
    {
      id: 'unity-development',
      name: 'Unity Development',
      summary: 'Shipping-ready workflows, scene architecture, prefabs, and rapid iteration.',
    },
    {
      id: 'unreal-experiments',
      name: 'Unreal Experiments',
      summary: 'Material/shader experiments, gameplay prototypes, and visual R&D.',
    },
    {
      id: 'tools-pipeline',
      name: 'Tools & Pipeline',
      summary: 'Developer-facing utilities, editor workflows, and production automation.',
    },
    {
      id: 'ai-simulation',
      name: 'AI / Simulation',
      summary: 'Decision systems, simulation loops, and behavior-driven gameplay.',
    },
    {
      id: 'ui-ux-implementation',
      name: 'UI / UX Implementation',
      summary: 'Readable, low-friction interfaces aligned with player goals.',
    },
    {
      id: 'playable-ads',
      name: 'Playable Ads',
      summary: 'Fast-loading ad gameplay with strict performance and event constraints.',
    },
    {
      id: 'web-backend-experience',
      name: 'Web / Backend Experience',
      summary: 'Web prototypes, APIs, and tool services that support game production.',
    },
    {
      id: 'game-feel-polish',
      name: 'Game Feel & Polish',
      summary: 'Combat tuning, feedback timing, and interactions that feel satisfying.',
    },
  ],
  games: [
    {
      id: 'biomic',
      title: 'Biomic',
      shortDescription: 'Unity PC ecosystem and resource-management game prototype.',
      pitch:
        'A systems-heavy ecosystem game where player decisions change resource flow and biome stability.',
      engineTools: ['Unity', 'C#'],
      platform: 'PC',
      role: 'Gameplay & Systems Developer',
      responsibilities: [
        'Implemented core gameplay loop',
        'Built resource management systems',
        'Designed system architecture',
      ],
      keySystems: ['Ecosystem simulation', 'Resource economy', 'Upgrade progression'],
      skillIds: [
        'gameplay-programming',
        'systems-design',
        'unity-development',
        'ai-simulation',
      ],
      mediaLabel: 'Biome simulation showcase placeholder',
    },
    {
      id: 'hospital-simulator-prototype',
      title: 'Hospital Simulator Prototype',
      shortDescription: 'Unity simulation prototype driven by GOAP AI behavior.',
      pitch:
        'A management simulation prototype where NPC agents prioritize dynamic tasks in a hospital environment.',
      engineTools: ['Unity', 'C#', 'GOAP'],
      platform: 'PC',
      role: 'Simulation Programmer',
      responsibilities: [
        'Created AI behavior logic',
        'Implemented core gameplay loop',
        'Designed system architecture',
      ],
      keySystems: ['GOAP planner', 'Patient flow simulation', 'Staff task scheduling'],
      skillIds: [
        'ai-simulation',
        'systems-design',
        'unity-development',
        'gameplay-programming',
      ],
      mediaLabel: 'Hospital simulation flow placeholder',
    },
    {
      id: 'playable-ad-project',
      title: 'Playable Ad Project',
      shortDescription: 'JavaScript/HTML5 mobile ad with lightweight gameplay.',
      pitch:
        'A playable ad built for rapid user onboarding, low memory budgets, and accurate conversion events.',
      engineTools: ['JavaScript', 'HTML5', 'Canvas'],
      platform: 'Mobile Ad Networks',
      role: 'Playable Ads Developer',
      responsibilities: [
        'Integrated mobile/playable ad requirements',
        'Optimized UI flow',
        'Implemented core gameplay loop',
      ],
      keySystems: ['Ad event hooks', 'Lightweight loop', 'Fast boot sequence'],
      skillIds: [
        'playable-ads',
        'web-backend-experience',
        'ui-ux-implementation',
        'gameplay-programming',
      ],
      mediaLabel: 'Playable ad interaction placeholder',
    },
    {
      id: 'pixel-combat-prototype',
      title: 'Pixel Combat Prototype',
      shortDescription: 'Unity pixel-art combat prototype focused on game feel.',
      pitch:
        'A short-loop combat prototype emphasizing hit feedback, timing windows, and responsive controls.',
      engineTools: ['Unity', 'C#', 'Aseprite'],
      platform: 'PC',
      role: 'Combat Programmer',
      responsibilities: [
        'Prototyped combat/game feel',
        'Implemented core gameplay loop',
        'Optimized UI flow',
      ],
      keySystems: ['Hit-stop timing', 'Attack state machine', 'Damage feedback'],
      skillIds: [
        'game-feel-polish',
        'gameplay-programming',
        'unity-development',
        'ui-ux-implementation',
      ],
      mediaLabel: 'Combat feel test placeholder',
    },
    {
      id: 'root-network-prototype',
      title: 'Root Network Prototype',
      shortDescription: 'Unity systems prototype about connected growth networks.',
      pitch:
        'A systemic prototype exploring branching networks, flow constraints, and progression trade-offs.',
      engineTools: ['Unity', 'C#'],
      platform: 'PC',
      role: 'Systems Prototyper',
      responsibilities: [
        'Built resource management systems',
        'Designed system architecture',
        'Implemented core gameplay loop',
      ],
      keySystems: ['Graph expansion', 'Node economy', 'Constraint solver'],
      skillIds: ['systems-design', 'unity-development', 'gameplay-programming'],
      mediaLabel: 'Network systems placeholder',
    },
    {
      id: 'unreal-shader-experiment',
      title: 'Unreal Shader Experiment',
      shortDescription: 'Unreal visual prototype for stylized rendering tests.',
      pitch:
        'A rendering experiment focused on material authoring and lightweight post-process stylization.',
      engineTools: ['Unreal Engine', 'Material Editor', 'Blueprints'],
      platform: 'PC',
      role: 'Technical Experimentation',
      responsibilities: [
        'Designed system architecture',
        'Prototyped combat/game feel',
        'Optimized UI flow',
      ],
      keySystems: ['Custom material graph', 'Stylized post process', 'Debug visualization'],
      skillIds: ['unreal-experiments', 'game-feel-polish', 'tools-pipeline'],
      mediaLabel: 'Unreal visual pass placeholder',
    },
    {
      id: 'rust-game-tooling-experiment',
      title: 'Rust Game Tooling Experiment',
      shortDescription: 'Rust prototype for game production tooling and data transforms.',
      pitch:
        'A command-line and data tooling experiment that validates faster content pipeline workflows.',
      engineTools: ['Rust', 'CLI', 'Serde'],
      platform: 'Desktop Tooling',
      role: 'Tools Programmer',
      responsibilities: [
        'Developed editor tools',
        'Designed system architecture',
        'Optimized UI flow',
      ],
      keySystems: ['Data validation pipeline', 'Batch asset transforms', 'Build report generation'],
      skillIds: ['tools-pipeline', 'web-backend-experience', 'systems-design'],
      mediaLabel: 'Tooling output placeholder',
    },
    {
      id: 'web-game-prototype',
      title: 'Web Game Prototype',
      shortDescription: 'Browser-based HTML5/Canvas prototype with core gameplay loop.',
      pitch:
        'A lightweight web game prototype used to validate mechanics quickly with immediate shareability.',
      engineTools: ['HTML5', 'Canvas', 'TypeScript'],
      platform: 'Web',
      role: 'Web Gameplay Developer',
      responsibilities: [
        'Implemented core gameplay loop',
        'Optimized UI flow',
        'Integrated mobile/playable ad requirements',
      ],
      keySystems: ['Canvas renderer', 'Input handling', 'State management'],
      skillIds: [
        'web-backend-experience',
        'gameplay-programming',
        'ui-ux-implementation',
        'playable-ads',
      ],
      mediaLabel: 'Web prototype footage placeholder',
    },
    {
      id: 'mobile-puzzle-prototype',
      title: 'Mobile Puzzle Prototype',
      shortDescription: 'Unity mobile puzzle prototype with clean interaction flow.',
      pitch:
        'A mobile-first puzzle prototype that emphasizes readability, progression pacing, and retention hooks.',
      engineTools: ['Unity', 'C#'],
      platform: 'Mobile',
      role: 'Gameplay & UI Developer',
      responsibilities: [
        'Optimized UI flow',
        'Implemented core gameplay loop',
        'Built resource management systems',
      ],
      keySystems: ['Puzzle state evaluator', 'Hint economy', 'Touch interaction model'],
      skillIds: ['unity-development', 'ui-ux-implementation', 'systems-design'],
      mediaLabel: 'Mobile puzzle walkthrough placeholder',
    },
    {
      id: 'game-jam-project',
      title: 'Game Jam Project',
      shortDescription: 'Small polished prototype built in a short game jam cycle.',
      pitch:
        'A rapid game jam build focused on scope control, strong feedback, and an end-to-end playable loop.',
      engineTools: ['Unity', 'Godot'],
      platform: 'PC',
      role: 'Generalist Game Developer',
      responsibilities: [
        'Prototyped combat/game feel',
        'Implemented core gameplay loop',
        'Designed system architecture',
      ],
      keySystems: ['Rapid content pipeline', 'Feedback and polish pass', 'Jam-scope production planning'],
      skillIds: [
        'gameplay-programming',
        'game-feel-polish',
        'unity-development',
        'systems-design',
      ],
      mediaLabel: 'Game jam gameplay placeholder',
    },
  ],
};
