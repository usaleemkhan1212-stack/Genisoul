/**
 * Editorial photography, served locally from /public/images.
 * Source: Unsplash (free licence), downloaded for Phase 1. Replace with
 * commissioned brand photography when available — keep the same keys.
 *
 * Each key is used in ONE place on the site so no photograph repeats.
 */
export interface Photo {
  src: string
  alt: string
}

const img = (name: string) => `/images/${name}.jpg`

export const photos = {
  // ── Homepage & shared sections ─────────────────────────────────────────
  hero: { src: img('hero'), alt: 'A father laughing with his two young children in warm evening light outdoors.' },
  philosophy: { src: img('philosophy'), alt: 'A mother and her young daughter reading a picture book together in a garden.' },
  childFeature: { src: img('child-feature'), alt: 'A young child concentrating on a colourful craft activity at a table.' },
  hands: { src: img('hands'), alt: 'Several hands resting gently on top of one another in support.' },
  onlineCall: { src: img('online-call'), alt: 'A laptop on a wooden desk showing a video call, next to a plant.' },
  menu: { src: img('menu'), alt: 'A grandparent carrying a small child through a sunlit field.' },

  // ── Services ───────────────────────────────────────────────────────────
  counselling: { src: img('counselling'), alt: 'Two women in a warm, attentive conversation by a window.' },
  childPlay: { src: img('child-play'), alt: 'A child with painted hands laughing during creative play.' },
  familyField: { src: img('family-field'), alt: 'A family walking together through a sunlit meadow.' },
  childrenLearning: { src: img('children-learning'), alt: 'Children working together on a learning activity at a classroom table.' },
  familyCouch: { src: img('family-couch'), alt: 'A mother reading with her two children on a sofa at home.' },
  onlineDesk: { src: img('online-desk'), alt: 'A calm home workspace with a laptop and natural light.' },

  // ── About & programmes ─────────────────────────────────────────────────
  childrenGroup: { src: img('children-group'), alt: 'A group of South Asian children smiling together outdoors.' },
  road: { src: img('road'), alt: 'A long road winding towards distant mountains.' },
  conversationCircle: { src: img('conversation-circle'), alt: 'A small group of adults seated in a circle, talking openly.' },
  students: { src: img('students'), alt: 'Young adults studying together around a laptop.' },
  classroom: { src: img('classroom'), alt: 'A teacher with a group of children in a bright classroom.' },
  meeting: { src: img('meeting'), alt: 'Colleagues in discussion around a table in a modern office.' },
  leaves: { src: img('leaves'), alt: 'Dense green foliage in soft light.' },

  // ── Programmes ─────────────────────────────────────────────────────────
  programmeMindfulParenting: { src: img('programme-mindful-parenting'), alt: 'A family laughing together outdoors in warm light.' },
  programmeWellbeing: { src: img('programme-wellbeing'), alt: 'A person sitting in quiet meditation as the sun sets.' },
  programmeSchools: { src: img('programme-schools'), alt: 'A teacher leading a lively classroom of children.' },
  programmeGrowth: { src: img('programme-growth'), alt: 'Friends standing arm in arm on a hillside at sunset.' },
  programmePlay: { src: img('programme-play'), alt: 'A young child concentrating on drawing with a pencil.' },

  // ── Resources: Child Development ───────────────────────────────────────
  childPaint: { src: img('child-paint'), alt: 'A toddler laughing with delight while sitting on a wooden bench.' },
  kidsForest: { src: img('kids-forest'), alt: 'Children leaping joyfully along a forest path.' },
  toddlerSteps: { src: img('toddler-steps'), alt: 'A small child running and jumping across a park lawn, holding an adult’s hand.' },
  childrenFriends: { src: img('children-friends'), alt: 'Two young children in superhero masks playing together.' },

  // ── Resources: Parenting ───────────────────────────────────────────────
  parentTired: { src: img('parent-tired'), alt: 'A parent cradling a newborn baby close to their chest.' },
  parentToddler: { src: img('parent-toddler'), alt: 'A toddler in a woolly jumper calling out with an open mouth.' },
  familyScreens: { src: img('family-screens'), alt: 'A woman at a desk looking at her phone beside a laptop.' },
  coupleTalk: { src: img('couple-talk'), alt: 'Two hands forming a heart shape against a sunset.' },

  // ── Resources: Psychology ──────────────────────────────────────────────
  counsellingRoom: { src: img('counselling-room'), alt: 'A smiling woman standing in the doorway of a warm, welcoming room.' },
  anxietyWindow: { src: img('anxiety-window'), alt: 'A person gazing thoughtfully out of a window.' },
  lowMoodMorning: { src: img('low-mood-morning'), alt: 'A person resting quietly in soft, low light.' },
  therapyChairs: { src: img('therapy-chairs'), alt: 'A neon sign reading “breathe” against dark foliage.' },

  // ── Resources: Emotional Wellbeing ─────────────────────────────────────
  journaling: { src: img('journaling'), alt: 'A hand writing in a notebook with a cup of coffee nearby.' },
  sleepCalm: { src: img('sleep-calm'), alt: 'A woman sleeping peacefully on a white pillow.' },
  restTea: { src: img('rest-tea'), alt: 'A cup of coffee resting on soft white bedding.' },
  boundariesWalk: { src: img('boundaries-walk'), alt: 'A person sitting alone on a mountain ridge at sunrise.' },

  // ── Resources: Personal Growth ─────────────────────────────────────────
  mountainPath: { src: img('mountain-path'), alt: 'Green mountain slopes under a glowing evening sky.' },
  habitMorning: { src: img('habit-morning'), alt: 'A hand holding a small white alarm clock.' },
  quietReading: { src: img('quiet-reading'), alt: 'The silhouette of a person reading a book at sunset.' },
  ordinaryDays: { src: img('ordinary-days'), alt: 'Hands preparing a colourful bowl of fresh food.' },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos
