export type Question = {
  id: number;
  text: string;
  options: {
    text: string;
    clue: string;
    impact: "anxiety" | "chill" | "chaos";
    creatureWeights: Record<string, number>;
  }[];
};

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "When something goes wrong unexpectedly, you usually:",
    options: [
      { 
        text: "Panic internally", 
        clue: "You notice fresh, frantic claw marks on a nearby tree.", 
        impact: "anxiety",
        creatureWeights: { "Panic Rabbit": 3, "Overthinking Owl": 1 }
      },
      { 
        text: "Stay calm but spiral later", 
        clue: "A trail of nervous footprints leads deeper into the fog.", 
        impact: "anxiety",
        creatureWeights: { "Overthinking Owl": 3, "Burnout Bear": 1 }
      },
      { 
        text: "Laugh then collapse later", 
        clue: "A snapping branch echoes in the distance, followed by a faint giggle.", 
        impact: "chaos",
        creatureWeights: { "Deadline Hyena": 3, "Chaos Squirrel": 1 }
      },
      { 
        text: "Instantly problem solve", 
        clue: "Glowing eyes watch you from the shadows, evaluating your efficiency.", 
        impact: "chill",
        creatureWeights: { "Silent Wolf": 3, "Burnout Bear": 1 }
      },
    ],
  },
  {
    id: 2,
    text: "Your unread notifications look like:",
    options: [
      { 
        text: "0 to 3", 
        clue: "You find a nest made entirely of neatly shredded paper scraps.", 
        impact: "chill",
        creatureWeights: { "Silent Wolf": 2, "Overthinking Owl": 2 }
      },
      { 
        text: "Manageable chaos", 
        clue: "Hyperactive movement in the bushes suggests something is catching up.", 
        impact: "chaos",
        creatureWeights: { "Chaos Squirrel": 3, "Deadline Hyena": 1 }
      },
      { 
        text: "Dangerous numbers", 
        clue: "The air grows heavy; a hidden creature makes a low, rumbling noise.", 
        impact: "anxiety",
        creatureWeights: { "Burnout Bear": 2, "Panic Rabbit": 2 }
      },
      { 
        text: "I fear opening apps", 
        clue: "A sudden rustling behind you makes your heart skip a beat.", 
        impact: "anxiety",
        creatureWeights: { "Panic Rabbit": 3, "Deadline Hyena": 1 }
      },
    ],
  },
  {
    id: 3,
    text: "At night your mind usually:",
    options: [
      { 
        text: "Replays conversations", 
        clue: "A distant owl cries out your secrets to the moon.", 
        impact: "anxiety",
        creatureWeights: { "Overthinking Owl": 4 }
      },
      { 
        text: "Creates future disasters", 
        clue: "A rushing shadow flickers past your vision, gone in a blink.", 
        impact: "anxiety",
        creatureWeights: { "Panic Rabbit": 2, "Overthinking Owl": 2 }
      },
      { 
        text: "Makes giant plans", 
        clue: "You stumble upon a glowing cave filled with unfinished projects.", 
        impact: "chaos",
        creatureWeights: { "Chaos Squirrel": 3, "Deadline Hyena": 1 }
      },
      { 
        text: "Sleeps peacefully somehow", 
        clue: "The forest opens into a silent, moonlit meadow.", 
        impact: "chill",
        creatureWeights: { "Burnout Bear": 2, "Silent Wolf": 2 }
      },
    ],
  },
  {
    id: 4,
    text: "Your coping style:",
    options: [
      { 
        text: "Snacks", 
        clue: "A small pile of glowing berries has been left on a mossy stump.", 
        impact: "chill",
        creatureWeights: { "Chaos Squirrel": 2, "Burnout Bear": 1 }
      },
      { 
        text: "Naps", 
        clue: "You find a massive, comfortable-looking den lined with moss.", 
        impact: "chill",
        creatureWeights: { "Burnout Bear": 4 }
      },
      { 
        text: "Productivity mode", 
        clue: "Stones are stacked in perfectly organized towers across the path.", 
        impact: "chill",
        creatureWeights: { "Silent Wolf": 3, "Overthinking Owl": 1 }
      },
      { 
        text: "Disappearing briefly", 
        clue: "A narrow tunnel entrance leads under the roots of an ancient tree.", 
        impact: "anxiety",
        creatureWeights: { "Silent Wolf": 2, "Panic Rabbit": 2 }
      },
    ],
  },
  {
    id: 5,
    text: "Your biggest stress trigger:",
    options: [
      { 
        text: "Uncertainty", 
        clue: "The fog thickens until the trail is barely visible.", 
        impact: "anxiety",
        creatureWeights: { "Panic Rabbit": 2, "Overthinking Owl": 2 }
      },
      { 
        text: "Deadlines", 
        clue: "A rhythmic ticking sound emanates from the very trees themselves.", 
        impact: "chaos",
        creatureWeights: { "Deadline Hyena": 4 }
      },
      { 
        text: "Conflict", 
        clue: "Thorny vines crawl across the path, sensing tension.", 
        impact: "anxiety",
        creatureWeights: { "Silent Wolf": 2, "Overthinking Owl": 1 }
      },
      { 
        text: "Too many people", 
        clue: "The forest suddenly feels crowded with eyes, yet remains silent.", 
        impact: "anxiety",
        creatureWeights: { "Silent Wolf": 3, "Panic Rabbit": 1 }
      },
    ],
  },
];

export const CREATURES = [
  {
    name: "Overthinking Owl",
    image: "/images/overthinking_owl.png",
    summary: "Sees everything. Rests rarely. Your mind is a 4K theater playing 'What If' scenarios on loop.",
    tip: "Try the 5-4-3-2-1 grounding technique to exit your head and return to the forest floor.",
    color: "from-blue-900 to-indigo-900",
  },
  {
    name: "Deadline Hyena",
    image: "/images/deadline_hyena.png",
    summary: "Laughs in the face of danger until the urgency arrives. You thrive on adrenaline and near-disasters.",
    tip: "Break giant tasks into 'micro-tasks'. A hyena eats one bite at a time.",
    color: "from-orange-900 to-red-900",
  },
  {
    name: "Burnout Bear",
    image: "/images/burnout_bear.png",
    summary: "Strong for too long, then disappears. You carry the world until your embers start to fade.",
    tip: "Hibernation isn't lazy; it's survival. Schedule non-negotiable do-nothing time.",
    color: "from-amber-900 to-orange-950",
  },
  {
    name: "Panic Rabbit",
    image: "/images/panic_rabbit.png",
    summary: "Fast heartbeat, faster imagination. You're already five miles ahead in a race that hasn't started.",
    tip: "Box breathing (4s in, 4s hold, 4s out, 4s hold) signals to your body that the chase is over.",
    color: "from-cyan-900 to-blue-900",
  },
  {
    name: "Silent Wolf",
    image: "/images/silent_wolf.png",
    summary: "Handles everything quietly until overwhelmed. You are the lone guardian of your own chaos.",
    tip: "Vulnerability is a different kind of strength. Share one thing on your mind today.",
    color: "from-slate-800 to-slate-950",
  },
  {
    name: "Chaos Squirrel",
    image: "/images/chaos_squirrel.png",
    summary: "Energy everywhere, peace nowhere. You have 14 tabs open in your brain and 12 of them are playing music.",
    tip: "Pick one 'Focus Nut'. Complete one small thing before jumping to the next branch.",
    color: "from-emerald-900 to-green-950",
  },
];
