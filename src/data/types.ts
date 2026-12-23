export type CategoryId =
  | 'colors'
  | 'numbers'
  | 'alphabet'
  | 'animals'
  | 'birds'
  | 'body'
  | 'vehicles';

export type VoiceId = 'ana' | 'aria' | 'guy' | 'neerja';

export interface VoiceProfile {
  id: VoiceId;
  label: string;
  emoji: string;
  description: string;
  edgeVoice: string;
}

export interface LearningItem {
  id: string;
  category: CategoryId;
  name: string;
  /** Optional native/Marathi display label (e.g. "कार", "अग्निशमन गाडी") */
  localName?: string;
  /** Optional sub-group label (e.g. "Road", "Emergency", "Construction", "Air", "Water", "Railway") */
  subGroup?: string;
  /** Short subtitle displayed under the name in Learn mode */
  subtitle: string;
  /** Friendly phrase spoken aloud in Learn mode */
  learnSpeech: string;
  /** Prompt spoken aloud in Guess & Select mode */
  quizPrompt: string;
  /** Cheerful phrase spoken on correct guess */
  praiseSpeech: string;
  /** Fun fact or interactive action tip shown in the Learn activity card */
  funTip?: string;
  /** Primary accent color for the card and artwork */
  color: string;
  /** Soft pastel background for the card */
  bgColor: string;
  /** Optional secondary color for artwork details */
  accentColor?: string;
  /** Optional sound word badge (e.g. "Roar!", "Choo Choo!") */
  soundText?: string;
  /** Optional bundled acoustic sound effect key (animals, birds, vehicles) */
  sfxKey?: string;
  /** For numbers category: numeric value 1..10 */
  count?: number;
  /** For alphabet category: uppercase letter + example word */
  letter?: string;
  exampleWord?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  tagline: string;
  color: string;
  bgColor: string;
  borderColor: string;
  welcomeSpeech: string;
  subGroups?: string[];
  items: LearningItem[];
}

export type AppScreen =
  | { name: 'home' }
  | { name: 'learn'; categoryId: CategoryId }
  | { name: 'quiz'; categoryId: CategoryId; choiceCount: 2 | 4 };
