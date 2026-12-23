import { CategoryId, CategoryMeta, LearningItem, VoiceProfile } from './types';

export const VOICE_PROFILES: VoiceProfile[] = [
  {
    id: 'ana',
    label: 'Ana',
    emoji: '👧',
    description: 'Cute Kid Voice',
    edgeVoice: 'en-US-AnaNeural',
  },
  {
    id: 'aria',
    label: 'Aria',
    emoji: '👩',
    description: 'Warm Teacher',
    edgeVoice: 'en-US-AriaNeural',
  },
  {
    id: 'guy',
    label: 'Guy',
    emoji: '👨',
    description: 'Friendly Dad',
    edgeVoice: 'en-US-GuyNeural',
  },
  {
    id: 'neerja',
    label: 'Neerja',
    emoji: '🇮🇳',
    description: 'Indian English',
    edgeVoice: 'en-IN-NeerjaNeural',
  },
];

const PRAISE_PHRASES = [
  'Yay! Great job!',
  'Awesome! You got it!',
  'Super star! Well done!',
  'Hooray! You found it!',
  'Woohoo! Amazing work!',
  'Bravo! That is right!',
];

function pickPraise(idx: number): string {
  return PRAISE_PHRASES[idx % PRAISE_PHRASES.length];
}

const COLORS_ITEMS: LearningItem[] = [
  {
    id: 'color-red',
    category: 'colors',
    name: 'Red',
    subtitle: 'Red like an apple!',
    learnSpeech: 'Red! Red like a juicy apple!',
    quizPrompt: 'Can you find the color Red?',
    praiseSpeech: pickPraise(0),
    funTip: 'Look around! Can you spot something Red?',
    color: '#EF4444',
    bgColor: '#FEE2E2',
    accentColor: '#B91C1C',
  },
  {
    id: 'color-blue',
    category: 'colors',
    name: 'Blue',
    subtitle: 'Blue like the sky!',
    learnSpeech: 'Blue! Blue like the sunny sky!',
    quizPrompt: 'Can you find the color Blue?',
    praiseSpeech: pickPraise(1),
    funTip: 'The ocean and daytime sky are Blue!',
    color: '#3B82F6',
    bgColor: '#DBEAFE',
    accentColor: '#1D4ED8',
  },
  {
    id: 'color-yellow',
    category: 'colors',
    name: 'Yellow',
    subtitle: 'Yellow like the sun!',
    learnSpeech: 'Yellow! Yellow like the bright sun!',
    quizPrompt: 'Can you find the color Yellow?',
    praiseSpeech: pickPraise(2),
    funTip: 'Bananas and sunflowers are bright Yellow!',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
    accentColor: '#D97706',
  },
  {
    id: 'color-green',
    category: 'colors',
    name: 'Green',
    subtitle: 'Green like a leaf!',
    learnSpeech: 'Green! Green like a leafy tree!',
    quizPrompt: 'Can you find the color Green?',
    praiseSpeech: pickPraise(3),
    funTip: 'Grass, frogs, and tree leaves are Green!',
    color: '#22C55E',
    bgColor: '#DCFCE7',
    accentColor: '#15803D',
  },
  {
    id: 'color-orange',
    category: 'colors',
    name: 'Orange',
    subtitle: 'Orange like a carrot!',
    learnSpeech: 'Orange! Orange like a crunchy carrot!',
    quizPrompt: 'Can you find the color Orange?',
    praiseSpeech: pickPraise(4),
    funTip: 'Mix Red and Yellow to make Orange!',
    color: '#F97316',
    bgColor: '#FFEDD5',
    accentColor: '#C2410C',
  },
  {
    id: 'color-purple',
    category: 'colors',
    name: 'Purple',
    subtitle: 'Purple like grapes!',
    learnSpeech: 'Purple! Purple like sweet grapes!',
    quizPrompt: 'Can you find the color Purple?',
    praiseSpeech: pickPraise(5),
    funTip: 'Mix Red and Blue to make Purple!',
    color: '#A855F7',
    bgColor: '#F3E8FF',
    accentColor: '#7E22CE',
  },
  {
    id: 'color-pink',
    category: 'colors',
    name: 'Pink',
    subtitle: 'Pink like a flower!',
    learnSpeech: 'Pink! Pink like a pretty flower!',
    quizPrompt: 'Can you find the color Pink?',
    praiseSpeech: pickPraise(0),
    funTip: 'Flamingos and cotton candy are Pink!',
    color: '#EC4899',
    bgColor: '#FCE7F3',
    accentColor: '#BE185D',
  },
  {
    id: 'color-brown',
    category: 'colors',
    name: 'Brown',
    subtitle: 'Brown like a teddy!',
    learnSpeech: 'Brown! Brown like a cuddly teddy bear!',
    quizPrompt: 'Can you find the color Brown?',
    praiseSpeech: pickPraise(1),
    funTip: 'Chocolate and tree trunks are Brown!',
    color: '#92400E',
    bgColor: '#FDE68A',
    accentColor: '#78350F',
  },
  {
    id: 'color-black',
    category: 'colors',
    name: 'Black',
    subtitle: 'Black like the night!',
    learnSpeech: 'Black! Black like the starry night!',
    quizPrompt: 'Can you find the color Black?',
    praiseSpeech: pickPraise(2),
    funTip: 'Stars shine bright in the Black night sky!',
    color: '#1F2937',
    bgColor: '#E5E7EB',
    accentColor: '#111827',
  },
  {
    id: 'color-white',
    category: 'colors',
    name: 'White',
    subtitle: 'White like a cloud!',
    learnSpeech: 'White! White like a fluffy cloud!',
    quizPrompt: 'Can you find the color White?',
    praiseSpeech: pickPraise(3),
    funTip: 'Snow, milk, and fluffy clouds are White!',
    color: '#64748B',
    bgColor: '#F8FAFC',
    accentColor: '#94A3B8',
  },
];

const NUMBER_WORDS = [
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
];

const NUMBER_PALETTE = [
  { color: '#EF4444', bg: '#FEE2E2' },
  { color: '#F97316', bg: '#FFEDD5' },
  { color: '#EAB308', bg: '#FEF9C3' },
  { color: '#22C55E', bg: '#DCFCE7' },
  { color: '#06B6D4', bg: '#CFFAFE' },
  { color: '#3B82F6', bg: '#DBEAFE' },
  { color: '#6366F1', bg: '#E0E7FF' },
  { color: '#A855F7', bg: '#F3E8FF' },
  { color: '#EC4899', bg: '#FCE7F3' },
  { color: '#14B8A6', bg: '#CCFBF1' },
];

const NUMBERS_ITEMS: LearningItem[] = NUMBER_WORDS.map((word, idx) => {
  const num = idx + 1;
  const palette = NUMBER_PALETTE[idx];
  const starWord = num === 1 ? 'star' : 'stars';
  return {
    id: `num-${num}`,
    category: 'numbers',
    name: `${num}`,
    subtitle: `${word} ${starWord}`,
    learnSpeech: `${word}! Count ${num} ${starWord}!`,
    quizPrompt: `Can you find the number ${word}?`,
    praiseSpeech: pickPraise(idx),
    funTip: `Show ${num} ${num === 1 ? 'finger' : 'fingers'} on your hand!`,
    color: palette.color,
    bgColor: palette.bg,
    count: num,
  };
});

const ALPHABET_SEED: Array<[string, string, string, string]> = [
  ['A', 'Apple', '#EF4444', '#FEE2E2'],
  ['B', 'Ball', '#3B82F6', '#DBEAFE'],
  ['C', 'Cat', '#F97316', '#FFEDD5'],
  ['D', 'Dog', '#92400E', '#FEF3C7'],
  ['E', 'Egg', '#EAB308', '#FEF9C3'],
  ['F', 'Fish', '#06B6D4', '#CFFAFE'],
  ['G', 'Grapes', '#9333EA', '#F3E8FF'],
  ['H', 'Hat', '#EC4899', '#FCE7F3'],
  ['I', 'Ice Cream', '#F472B6', '#FCE7F3'],
  ['J', 'Juice', '#FB923C', '#FFEDD5'],
  ['K', 'Kite', '#10B981', '#D1FAE5'],
  ['L', 'Leaf', '#22C55E', '#DCFCE7'],
  ['M', 'Moon', '#6366F1', '#E0E7FF'],
  ['N', 'Nest', '#B45309', '#FEF3C7'],
  ['O', 'Orange', '#F97316', '#FFEDD5'],
  ['P', 'Pizza', '#EF4444', '#FEE2E2'],
  ['Q', 'Queen', '#A855F7', '#F3E8FF'],
  ['R', 'Rainbow', '#0EA5E9', '#E0F2FE'],
  ['S', 'Sun', '#F59E0B', '#FEF3C7'],
  ['T', 'Tree', '#16A34A', '#DCFCE7'],
  ['U', 'Umbrella', '#8B5CF6', '#EDE9FE'],
  ['V', 'Van', '#2563EB', '#DBEAFE'],
  ['W', 'Whale', '#0284C7', '#E0F2FE'],
  ['X', 'Xylophone', '#EC4899', '#FCE7F3'],
  ['Y', 'Yarn', '#E11D48', '#FFE4E6'],
  ['Z', 'Zebra', '#334155', '#F1F5F9'],
];

const ALPHABET_ITEMS: LearningItem[] = ALPHABET_SEED.map(
  ([letter, word, color, bgColor], idx) => ({
    id: `alpha-${letter.toLowerCase()}`,
    category: 'alphabet',
    name: `${letter} ${letter.toLowerCase()}`,
    subtitle: `${letter} is for ${word}`,
    learnSpeech: `${letter}! ${letter} is for ${word}!`,
    quizPrompt: `Can you find the letter ${letter}?`,
    praiseSpeech: pickPraise(idx),
    funTip: `Say "${letter} — ${word}" out loud!`,
    color,
    bgColor,
    letter,
    exampleWord: word,
  })
);

const ANIMALS_SEED: Array<{
  id: string;
  name: string;
  sound: string;
  sfxKey: string;
  learnSpeech: string;
  funTip: string;
  color: string;
  bgColor: string;
}> = [
  { id: 'animal-lion', name: 'Lion', sound: 'Roar!', sfxKey: 'roar', learnSpeech: 'Lion! The lion says Roar!', funTip: 'Can you do a big Lion ROAR?', color: '#D97706', bgColor: '#FEF3C7' },
  { id: 'animal-elephant', name: 'Elephant', sound: 'Toot!', sfxKey: 'trumpet', learnSpeech: 'Elephant! The elephant goes Toot toot!', funTip: 'Wave your arm like an Elephant trunk!', color: '#64748B', bgColor: '#E2E8F0' },
  { id: 'animal-cow', name: 'Cow', sound: 'Moo!', sfxKey: 'moo', learnSpeech: 'Cow! The cow says Moo!', funTip: 'Cows give us yummy milk! Say Moo!', color: '#334155', bgColor: '#F1F5F9' },
  { id: 'animal-dog', name: 'Dog', sound: 'Woof!', sfxKey: 'woof', learnSpeech: 'Dog! The puppy says Woof woof!', funTip: 'Dogs wag their tails when they are happy!', color: '#B45309', bgColor: '#FEF3C7' },
  { id: 'animal-cat', name: 'Cat', sound: 'Meow!', sfxKey: 'meow', learnSpeech: 'Cat! The kitty says Meow!', funTip: 'Soft little kitties love to purr and nap!', color: '#F97316', bgColor: '#FFEDD5' },
  { id: 'animal-monkey', name: 'Monkey', sound: 'Ooh Ah!', sfxKey: 'monkey', learnSpeech: 'Monkey! The monkey says Ooh ooh ah ah!', funTip: 'Monkeys love swinging on trees and eating bananas!', color: '#92400E', bgColor: '#FDE68A' },
  { id: 'animal-frog', name: 'Frog', sound: 'Ribbit!', sfxKey: 'ribbit', learnSpeech: 'Frog! The frog says Ribbit ribbit!', funTip: 'Can you hop up and down like a Frog?', color: '#16A34A', bgColor: '#DCFCE7' },
  { id: 'animal-pig', name: 'Pig', sound: 'Oink!', sfxKey: 'oink', learnSpeech: 'Pig! The piggy says Oink oink!', funTip: 'Piggies have cute curly tails!', color: '#EC4899', bgColor: '#FCE7F3' },
  { id: 'animal-sheep', name: 'Sheep', sound: 'Baa!', sfxKey: 'baa', learnSpeech: 'Sheep! The fluffy sheep says Baa!', funTip: 'Sheep have soft, fluffy white wool!', color: '#475569', bgColor: '#F1F5F9' },
  { id: 'animal-bear', name: 'Bear', sound: 'Grrr!', sfxKey: 'growl', learnSpeech: 'Bear! The big bear says Grrr!', funTip: 'Bears love sweet honey and big bear hugs!', color: '#78350F', bgColor: '#FEF3C7' },
  { id: 'animal-tiger', name: 'Tiger', sound: 'Grrr!', sfxKey: 'roar', learnSpeech: 'Tiger! The striped tiger says Grrr!', funTip: 'Tigers have orange fur with black stripes!', color: '#EA580C', bgColor: '#FFEDD5' },
  { id: 'animal-giraffe', name: 'Giraffe', sound: 'Munch!', sfxKey: 'munch', learnSpeech: 'Giraffe! The tall giraffe eats high leaves!', funTip: 'Giraffes have the longest necks in the world!', color: '#CA8A04', bgColor: '#FEF9C3' },
  { id: 'animal-zebra', name: 'Zebra', sound: 'Neigh!', sfxKey: 'neigh', learnSpeech: 'Zebra! Look at the black and white zebra!', funTip: 'Every zebra has its own special stripe pattern!', color: '#334155', bgColor: '#F1F5F9' },
  { id: 'animal-horse', name: 'Horse', sound: 'Neigh!', sfxKey: 'neigh', learnSpeech: 'Horse! The fast horse says Neigh!', funTip: 'Horses gallop clip-clop across the field!', color: '#92400E', bgColor: '#FEF3C7' },
  { id: 'animal-goat', name: 'Goat', sound: 'Meh!', sfxKey: 'baa', learnSpeech: 'Goat! The playful goat says Meh!', funTip: 'Goats love climbing up rocky hills!', color: '#64748B', bgColor: '#F1F5F9' },
  { id: 'animal-rabbit', name: 'Rabbit', sound: 'Hop Hop!', sfxKey: 'hop', learnSpeech: 'Rabbit! The bunny hops hop hop!', funTip: 'Bunnies have long ears and love crunchy carrots!', color: '#EC4899', bgColor: '#FCE7F3' },
  { id: 'animal-fox', name: 'Fox', sound: 'Yip!', sfxKey: 'woof', learnSpeech: 'Fox! The clever fox has a fluffy tail!', funTip: 'Foxes have big pointy ears and bushy tails!', color: '#EA580C', bgColor: '#FFEDD5' },
  { id: 'animal-deer', name: 'Deer', sound: 'Prance!', sfxKey: 'hop', learnSpeech: 'Deer! The gentle deer runs in the forest!', funTip: 'Baby deer are called fawns and have cute spots!', color: '#B45309', bgColor: '#FEF3C7' },
  { id: 'animal-panda', name: 'Panda', sound: 'Chomp!', sfxKey: 'munch', learnSpeech: 'Panda! The cute panda loves eating bamboo!', funTip: 'Pandas are cuddly black and white bears!', color: '#1E293B', bgColor: '#E2E8F0' },
  { id: 'animal-kangaroo', name: 'Kangaroo', sound: 'Boing!', sfxKey: 'hop', learnSpeech: 'Kangaroo! The kangaroo jumps boing boing!', funTip: 'Mama kangaroos carry babies in a cozy pouch!', color: '#D97706', bgColor: '#FEF3C7' },
  { id: 'animal-crocodile', name: 'Crocodile', sound: 'Snap!', sfxKey: 'snap', learnSpeech: 'Crocodile! The green crocodile goes Snap snap!', funTip: 'Crocodiles love swimming in warm rivers!', color: '#15803D', bgColor: '#DCFCE7' },
  { id: 'animal-hippo', name: 'Hippo', sound: 'Splash!', sfxKey: 'splash', learnSpeech: 'Hippo! The big hippo splashes in the water!', funTip: 'Hippos open their mouths super wide!', color: '#7C3AED', bgColor: '#EDE9FE' },
  { id: 'animal-turtle', name: 'Turtle', sound: 'Slow!', sfxKey: 'blub', learnSpeech: 'Turtle! The turtle carries a shell on its back!', funTip: 'Turtles walk slowly and swim smoothly!', color: '#0D9488', bgColor: '#CCFBF1' },
  { id: 'animal-dolphin', name: 'Dolphin', sound: 'Click!', sfxKey: 'dolphin', learnSpeech: 'Dolphin! The happy dolphin jumps in the sea!', funTip: 'Dolphins are super smart and love to play!', color: '#0284C7', bgColor: '#E0F2FE' },
];

const ANIMALS_ITEMS: LearningItem[] = ANIMALS_SEED.map((a, idx) => ({
  id: a.id,
  category: 'animals',
  name: a.name,
  subtitle: `Sound: ${a.sound}`,
  learnSpeech: a.learnSpeech,
  quizPrompt: `Can you find the ${a.name}?`,
  praiseSpeech: pickPraise(idx),
  funTip: a.funTip,
  color: a.color,
  bgColor: a.bgColor,
  soundText: a.sound,
  sfxKey: a.sfxKey,
}));

const BIRDS_SEED: Array<{
  id: string;
  name: string;
  sound: string;
  sfxKey: string;
  learnSpeech: string;
  funTip: string;
  color: string;
  bgColor: string;
}> = [
  { id: 'bird-parrot', name: 'Parrot', sound: 'Squawk!', sfxKey: 'squawk', learnSpeech: 'Parrot! The colorful parrot says Squawk!', funTip: 'Parrots can copy funny words you say!', color: '#16A34A', bgColor: '#DCFCE7' },
  { id: 'bird-owl', name: 'Owl', sound: 'Hoot!', sfxKey: 'hoot', learnSpeech: 'Owl! The wise owl says Hoot hoot!', funTip: 'Owls wake up at night and have big eyes!', color: '#92400E', bgColor: '#FEF3C7' },
  { id: 'bird-peacock', name: 'Peacock', sound: 'May-aw!', sfxKey: 'squawk', learnSpeech: 'Peacock! Look at the colorful peacock!', funTip: 'Peacocks open their colorful feathers like a fan!', color: '#0D9488', bgColor: '#CCFBF1' },
  { id: 'bird-duck', name: 'Duck', sound: 'Quack!', sfxKey: 'quack', learnSpeech: 'Duck! The yellow duck says Quack quack!', funTip: 'Ducks love splashing and swimming in ponds!', color: '#EAB308', bgColor: '#FEF9C3' },
  { id: 'bird-penguin', name: 'Penguin', sound: 'Honk!', sfxKey: 'quack', learnSpeech: 'Penguin! The happy penguin waddles on the snow!', funTip: 'Can you waddle side to side like a Penguin?', color: '#1E293B', bgColor: '#E0F2FE' },
  { id: 'bird-flamingo', name: 'Flamingo', sound: 'Honk!', sfxKey: 'squawk', learnSpeech: 'Flamingo! The pink flamingo stands on one leg!', funTip: 'Try balancing on one leg like a Flamingo!', color: '#EC4899', bgColor: '#FCE7F3' },
  { id: 'bird-crow', name: 'Crow', sound: 'Caw!', sfxKey: 'caw', learnSpeech: 'Crow! The black crow says Caw caw!', funTip: 'Crows are very smart black birds!', color: '#334155', bgColor: '#E2E8F0' },
  { id: 'bird-eagle', name: 'Eagle', sound: 'Screech!', sfxKey: 'eagle', learnSpeech: 'Eagle! The strong eagle flies high in the sky!', funTip: 'Spread your arms wide and soar like an Eagle!', color: '#78350F', bgColor: '#FFEDD5' },
  { id: 'bird-sparrow', name: 'Sparrow', sound: 'Chirp!', sfxKey: 'chirp', learnSpeech: 'Sparrow! The little sparrow says Chirp chirp!', funTip: 'Sparrows sing cheerful songs every morning!', color: '#B45309', bgColor: '#FEF3C7' },
  { id: 'bird-pigeon', name: 'Pigeon', sound: 'Coo Coo!', sfxKey: 'coo', learnSpeech: 'Pigeon! The gentle pigeon says Coo coo!', funTip: 'Pigeons love pecking seeds in the park!', color: '#64748B', bgColor: '#E2E8F0' },
  { id: 'bird-hen', name: 'Hen', sound: 'Cluck!', sfxKey: 'cluck', learnSpeech: 'Hen! The mother hen says Cluck cluck!', funTip: 'Hens keep their little baby chicks warm!', color: '#DC2626', bgColor: '#FEE2E2' },
  { id: 'bird-rooster', name: 'Rooster', sound: 'Cock-a-doodle!', sfxKey: 'rooster', learnSpeech: 'Rooster! The rooster wakes everyone up at sunrise!', funTip: 'Roosters sing when the morning sun rises!', color: '#EA580C', bgColor: '#FFEDD5' },
  { id: 'bird-swan', name: 'Swan', sound: 'Glide!', sfxKey: 'splash', learnSpeech: 'Swan! The graceful white swan glides on the lake!', funTip: 'Swans have long curved necks and snowy feathers!', color: '#0284C7', bgColor: '#E0F2FE' },
  { id: 'bird-woodpecker', name: 'Woodpecker', sound: 'Tap Tap!', sfxKey: 'woodpecker', learnSpeech: 'Woodpecker! The woodpecker goes Tap tap tap!', funTip: 'Woodpeckers tap on tree trunks with their beaks!', color: '#EF4444', bgColor: '#FEE2E2' },
  { id: 'bird-kingfisher', name: 'Kingfisher', sound: 'Tweet!', sfxKey: 'chirp', learnSpeech: 'Kingfisher! The bright blue kingfisher dives for fish!', funTip: 'Kingfishers have sparkling blue and orange feathers!', color: '#0EA5E9', bgColor: '#E0F2FE' },
  { id: 'bird-ostrich', name: 'Ostrich', sound: 'Boom!', sfxKey: 'hop', learnSpeech: 'Ostrich! The giant ostrich runs super fast!', funTip: 'Ostriches are the biggest birds in the world!', color: '#475569', bgColor: '#F1F5F9' },
  { id: 'bird-robin', name: 'Robin', sound: 'Tweet!', sfxKey: 'chirp', learnSpeech: 'Robin! The red robin sings a sweet song!', funTip: 'Robins have a bright red tummy and love springtime!', color: '#E11D48', bgColor: '#FFE4E6' },
  { id: 'bird-stork', name: 'Stork', sound: 'Clack!', sfxKey: 'snap', learnSpeech: 'Stork! The tall stork has long legs and a long beak!', funTip: 'Storks build huge cozy nests up high!', color: '#0F172A', bgColor: '#E2E8F0' },
];

const BIRDS_ITEMS: LearningItem[] = BIRDS_SEED.map((b, idx) => ({
  id: b.id,
  category: 'birds',
  name: b.name,
  subtitle: `Sound: ${b.sound}`,
  learnSpeech: b.learnSpeech,
  quizPrompt: `Can you find the ${b.name}?`,
  praiseSpeech: pickPraise(idx),
  funTip: b.funTip,
  color: b.color,
  bgColor: b.bgColor,
  soundText: b.sound,
  sfxKey: b.sfxKey,
}));

const BODY_PARTS_ITEMS: LearningItem[] = [
  {
    id: 'body-head',
    category: 'body',
    name: 'Head',
    subtitle: 'Nod your head!',
    learnSpeech: 'Head! Tap the top of your head!',
    quizPrompt: 'Can you find the Head?',
    praiseSpeech: pickPraise(0),
    funTip: 'Nod your head up and down!',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
    soundText: 'Nod!',
  },
  {
    id: 'body-eyes',
    category: 'body',
    name: 'Eyes',
    subtitle: 'We see with our eyes!',
    learnSpeech: 'Eyes! Blink your bright eyes!',
    quizPrompt: 'Where are the Eyes?',
    praiseSpeech: pickPraise(1),
    funTip: 'Blink, blink! We use our eyes to see colors!',
    color: '#3B82F6',
    bgColor: '#DBEAFE',
    soundText: 'Blink!',
  },
  {
    id: 'body-ears',
    category: 'body',
    name: 'Ears',
    subtitle: 'We hear with our ears!',
    learnSpeech: 'Ears! We listen to music with our ears!',
    quizPrompt: 'Can you find the Ears?',
    praiseSpeech: pickPraise(2),
    funTip: 'Touch both of your ears right now!',
    color: '#EC4899',
    bgColor: '#FCE7F3',
    soundText: 'Listen!',
  },
  {
    id: 'body-nose',
    category: 'body',
    name: 'Nose',
    subtitle: 'We smell with our nose!',
    learnSpeech: 'Nose! Boop your cute little nose!',
    quizPrompt: 'Where is the Nose?',
    praiseSpeech: pickPraise(3),
    funTip: 'Sniff, sniff! Smell a yummy flower!',
    color: '#F97316',
    bgColor: '#FFEDD5',
    soundText: 'Sniff!',
  },
  {
    id: 'body-mouth',
    category: 'body',
    name: 'Mouth',
    subtitle: 'Smile and talk!',
    learnSpeech: 'Mouth! Show me a big happy smile!',
    quizPrompt: 'Can you find the Mouth?',
    praiseSpeech: pickPraise(4),
    funTip: 'Give your biggest, happiest smile!',
    color: '#EF4444',
    bgColor: '#FEE2E2',
    soundText: 'Smile!',
  },
  {
    id: 'body-teeth',
    category: 'body',
    name: 'Teeth',
    subtitle: 'Brush them clean!',
    learnSpeech: 'Teeth! Brush your shiny white teeth!',
    quizPrompt: 'Where are the Teeth?',
    praiseSpeech: pickPraise(5),
    funTip: 'Brush, brush, brush every morning and night!',
    color: '#06B6D4',
    bgColor: '#CFFAFE',
    soundText: 'Brush!',
  },
  {
    id: 'body-tongue',
    category: 'body',
    name: 'Tongue',
    subtitle: 'We taste yummy food!',
    learnSpeech: 'Tongue! We taste sweet ice cream with our tongue!',
    quizPrompt: 'Can you find the Tongue?',
    praiseSpeech: pickPraise(0),
    funTip: 'Yum! Our tongue tastes sweet and sour!',
    color: '#E11D48',
    bgColor: '#FFE4E6',
    soundText: 'Yum!',
  },
  {
    id: 'body-hands',
    category: 'body',
    name: 'Hands',
    subtitle: 'Clap your hands!',
    learnSpeech: 'Hands! Clap, clap, clap your hands!',
    quizPrompt: 'Where are the Hands?',
    praiseSpeech: pickPraise(1),
    funTip: 'Wave hello and clap your hands together!',
    color: '#10B981',
    bgColor: '#D1FAE5',
    soundText: 'Clap!',
  },
  {
    id: 'body-fingers',
    category: 'body',
    name: 'Fingers',
    subtitle: 'Wiggle ten fingers!',
    learnSpeech: 'Fingers! Wiggle all ten fingers!',
    quizPrompt: 'Can you find the Fingers?',
    praiseSpeech: pickPraise(2),
    funTip: 'Wiggle your fingers like twinkling stars!',
    color: '#8B5CF6',
    bgColor: '#EDE9FE',
    soundText: 'Wiggle!',
  },
  {
    id: 'body-feet',
    category: 'body',
    name: 'Feet',
    subtitle: 'Stomp your feet!',
    learnSpeech: 'Feet! Stomp, stomp, stomp your feet!',
    quizPrompt: 'Where are the Feet?',
    praiseSpeech: pickPraise(3),
    funTip: 'We use our feet to walk, run, and jump!',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    soundText: 'Stomp!',
  },
  {
    id: 'body-hair',
    category: 'body',
    name: 'Hair',
    subtitle: 'On top of your head!',
    learnSpeech: 'Hair! Comb your neat and tidy hair!',
    quizPrompt: 'Can you find the Hair?',
    praiseSpeech: pickPraise(4),
    funTip: 'Hair keeps the top of your head warm!',
    color: '#78350F',
    bgColor: '#FEF3C7',
    soundText: 'Comb!',
  },
  {
    id: 'body-heart',
    category: 'body',
    name: 'Heart',
    subtitle: 'Goes thump thump!',
    learnSpeech: 'Heart! Your heart goes thump thump inside!',
    quizPrompt: 'Where is the Heart?',
    praiseSpeech: pickPraise(5),
    funTip: 'Put your hand on your chest to feel your heart!',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    soundText: 'Thump!',
  },
];

// All 40 Vehicles across 6 groups (Road, Emergency, Construction, Air, Water, Railway)
const VEHICLE_SEED: Array<{
  id: string;
  name: string;
  localName: string;
  sound: string;
  subGroup: string;
  color: string;
  bgColor: string;
}> = [
  // 1. Road Vehicles (12)
  { id: 'vehicle-car', name: 'Car', localName: 'कार', sound: 'Vroom!', subGroup: 'Road', color: '#EF4444', bgColor: '#FEE2E2' },
  { id: 'vehicle-bus', name: 'Bus', localName: 'बस', sound: 'Honk!', subGroup: 'Road', color: '#3B82F6', bgColor: '#DBEAFE' },
  { id: 'vehicle-school-bus', name: 'School Bus', localName: 'स्कूल बस', sound: 'Beep!', subGroup: 'Road', color: '#F59E0B', bgColor: '#FEF3C7' },
  { id: 'vehicle-truck', name: 'Truck', localName: 'ट्रक', sound: 'Vroom!', subGroup: 'Road', color: '#16A34A', bgColor: '#DCFCE7' },
  { id: 'vehicle-bicycle', name: 'Bicycle', localName: 'सायकल', sound: 'Ring Ring!', subGroup: 'Road', color: '#10B981', bgColor: '#D1FAE5' },
  { id: 'vehicle-motorcycle', name: 'Motorcycle', localName: 'मोटारसायकल', sound: 'Brrrm!', subGroup: 'Road', color: '#DC2626', bgColor: '#FEE2E2' },
  { id: 'vehicle-scooter', name: 'Scooter', localName: 'स्कूटर', sound: 'Brrrm!', subGroup: 'Road', color: '#EC4899', bgColor: '#FCE7F3' },
  { id: 'vehicle-auto-rickshaw', name: 'Auto Rickshaw', localName: 'रिक्षा', sound: 'Tring Tring!', subGroup: 'Road', color: '#CA8A04', bgColor: '#FEF9C3' },
  { id: 'vehicle-taxi', name: 'Taxi', localName: 'टॅक्सी', sound: 'Beep Beep!', subGroup: 'Road', color: '#EAB308', bgColor: '#FEF9C3' },
  { id: 'vehicle-tractor', name: 'Tractor', localName: 'ट्रॅक्टर', sound: 'Rumble!', subGroup: 'Road', color: '#15803D', bgColor: '#DCFCE7' },
  { id: 'vehicle-van', name: 'Van', localName: 'व्हॅन', sound: 'Vroom!', subGroup: 'Road', color: '#6366F1', bgColor: '#E0E7FF' },
  { id: 'vehicle-jeep', name: 'Jeep', localName: 'जीप', sound: 'Vroom!', subGroup: 'Road', color: '#047857', bgColor: '#D1FAE5' },

  // 2. Emergency Vehicles (6)
  { id: 'vehicle-ambulance', name: 'Ambulance', localName: 'रुग्णवाहिका', sound: 'Wee-Woo!', subGroup: 'Emergency', color: '#EF4444', bgColor: '#FEE2E2' },
  { id: 'vehicle-firetruck', name: 'Fire Truck', localName: 'अग्निशमन गाडी', sound: 'Nee-Naw!', subGroup: 'Emergency', color: '#DC2626', bgColor: '#FEE2E2' },
  { id: 'vehicle-police-car', name: 'Police Car', localName: 'पोलीस गाडी', sound: 'Wee-Woo!', subGroup: 'Emergency', color: '#1D4ED8', bgColor: '#DBEAFE' },
  { id: 'vehicle-police-bike', name: 'Police Bike', localName: 'पोलीस मोटारसायकल', sound: 'Vroom!', subGroup: 'Emergency', color: '#2563EB', bgColor: '#DBEAFE' },
  { id: 'vehicle-rescue-van', name: 'Rescue Van', localName: 'बचाव गाडी', sound: 'Beep!', subGroup: 'Emergency', color: '#EA580C', bgColor: '#FFEDD5' },
  { id: 'vehicle-tow-truck', name: 'Tow Truck', localName: 'टोइंग ट्रक', sound: 'Vroom!', subGroup: 'Emergency', color: '#D97706', bgColor: '#FEF3C7' },

  // 3. Construction Vehicles (6)
  { id: 'vehicle-excavator', name: 'Excavator', localName: 'जेसीबी', sound: 'Dig Dig!', subGroup: 'Construction', color: '#EAB308', bgColor: '#FEF9C3' },
  { id: 'vehicle-bulldozer', name: 'Bulldozer', localName: 'बुलडोझर', sound: 'Rumble!', subGroup: 'Construction', color: '#F59E0B', bgColor: '#FEF3C7' },
  { id: 'vehicle-crane', name: 'Crane', localName: 'क्रेन', sound: 'Whirr!', subGroup: 'Construction', color: '#D97706', bgColor: '#FEF3C7' },
  { id: 'vehicle-cement-mixer', name: 'Cement Mixer', localName: 'मिक्सर ट्रक', sound: 'Rumble!', subGroup: 'Construction', color: '#F97316', bgColor: '#FFEDD5' },
  { id: 'vehicle-road-roller', name: 'Road Roller', localName: 'रोड रोलर', sound: 'Rumble!', subGroup: 'Construction', color: '#CA8A04', bgColor: '#FEF9C3' },
  { id: 'vehicle-dumper', name: 'Dumper', localName: 'डंपर', sound: 'Vroom!', subGroup: 'Construction', color: '#EA580C', bgColor: '#FFEDD5' },

  // 4. Air Vehicles (6)
  { id: 'vehicle-aeroplane', name: 'Aeroplane', localName: 'विमान', sound: 'Whoooosh!', subGroup: 'Air', color: '#0EA5E9', bgColor: '#E0F2FE' },
  { id: 'vehicle-helicopter', name: 'Helicopter', localName: 'हेलिकॉप्टर', sound: 'Thup-Thup!', subGroup: 'Air', color: '#0284C7', bgColor: '#E0F2FE' },
  { id: 'vehicle-hot-air-balloon', name: 'Hot Air Balloon', localName: 'गरम हवेचा फुगा', sound: 'Whoosh!', subGroup: 'Air', color: '#EC4899', bgColor: '#FCE7F3' },
  { id: 'vehicle-rocket', name: 'Rocket', localName: 'रॉकेट', sound: 'Zoom!', subGroup: 'Air', color: '#7C3AED', bgColor: '#EDE9FE' },
  { id: 'vehicle-fighter-jet', name: 'Fighter Jet', localName: 'लढाऊ विमान', sound: 'Whoooosh!', subGroup: 'Air', color: '#475569', bgColor: '#E2E8F0' },
  { id: 'vehicle-glider', name: 'Glider', localName: 'ग्लायडर', sound: 'Whoosh!', subGroup: 'Air', color: '#06B6D4', bgColor: '#CFFAFE' },

  // 5. Water Vehicles (5)
  { id: 'vehicle-ship', name: 'Ship', localName: 'जहाज', sound: 'Horn!', subGroup: 'Water', color: '#1D4ED8', bgColor: '#DBEAFE' },
  { id: 'vehicle-boat', name: 'Boat', localName: 'होडी', sound: 'Splash!', subGroup: 'Water', color: '#0284C7', bgColor: '#E0F2FE' },
  { id: 'vehicle-sailboat', name: 'Sailboat', localName: 'शिडाची होडी', sound: 'Whoosh!', subGroup: 'Water', color: '#0EA5E9', bgColor: '#E0F2FE' },
  { id: 'vehicle-submarine', name: 'Submarine', localName: 'पाणबुडी', sound: 'Blub Blub!', subGroup: 'Water', color: '#EAB308', bgColor: '#FEF9C3' },
  { id: 'vehicle-speedboat', name: 'Speedboat', localName: 'वेगवान बोट', sound: 'Vroom!', subGroup: 'Water', color: '#EF4444', bgColor: '#FEE2E2' },

  // 6. Railway Vehicles (5)
  { id: 'vehicle-train', name: 'Train', localName: 'आगगाडी', sound: 'Choo Choo!', subGroup: 'Railway', color: '#2563EB', bgColor: '#DBEAFE' },
  { id: 'vehicle-passenger-train', name: 'Passenger Train', localName: 'प्रवासी रेल्वे', sound: 'Choo Choo!', subGroup: 'Railway', color: '#0284C7', bgColor: '#E0F2FE' },
  { id: 'vehicle-metro-train', name: 'Metro Train', localName: 'मेट्रो', sound: 'Ding Ding!', subGroup: 'Railway', color: '#7C3AED', bgColor: '#EDE9FE' },
  { id: 'vehicle-bullet-train', name: 'Bullet Train', localName: 'बुलेट ट्रेन', sound: 'Whoosh!', subGroup: 'Railway', color: '#0EA5E9', bgColor: '#E0F2FE' },
  { id: 'vehicle-toy-train', name: 'Toy Train', localName: 'खेळण्याची आगगाडी', sound: 'Choo Choo!', subGroup: 'Railway', color: '#EC4899', bgColor: '#FCE7F3' },
];

function vehicleSfxKey(sound: string): string {
  const s = sound.toLowerCase();
  if (s.includes('wee-woo')) return 'siren_weewoo';
  if (s.includes('nee-naw')) return 'siren_neenaw';
  if (s.includes('ring') || s.includes('tring')) return 'bell';
  if (s.includes('ding')) return 'ding';
  if (s.includes('choo')) return 'train';
  if (s.includes('horn')) return 'ship_horn';
  if (s.includes('honk')) return 'honk';
  if (s.includes('beep')) return 'beep';
  if (s.includes('thup')) return 'helicopter';
  if (s.includes('whoosh') || s.includes('zoom')) return 'whoosh';
  if (s.includes('splash')) return 'splash';
  if (s.includes('blub')) return 'blub';
  if (s.includes('dig') || s.includes('whirr') || s.includes('rumble')) return 'rumble';
  return 'vroom';
}

const VEHICLES_ITEMS: LearningItem[] = VEHICLE_SEED.map((v, idx) => ({
  id: v.id,
  category: 'vehicles',
  name: v.name,
  localName: v.localName,
  subGroup: v.subGroup,
  subtitle: `${v.localName} • Goes ${v.sound}`,
  learnSpeech: `${v.name}! The ${v.name.toLowerCase()} goes ${v.sound}`,
  quizPrompt: `Can you find the ${v.name}?`,
  praiseSpeech: pickPraise(idx),
  funTip: `${v.subGroup} Vehicle • Sound: ${v.sound}`,
  color: v.color,
  bgColor: v.bgColor,
  soundText: v.sound,
  sfxKey: vehicleSfxKey(v.sound),
}));

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'colors',
    title: 'Colors',
    tagline: '10 Bright Colors',
    color: '#EC4899',
    bgColor: '#FCE7F3',
    borderColor: '#F9A8D4',
    welcomeSpeech: 'Let us learn Colors!',
    items: COLORS_ITEMS,
  },
  {
    id: 'numbers',
    title: 'Numbers',
    tagline: 'Count 1 to 10',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
    borderColor: '#FCD34D',
    welcomeSpeech: 'Let us count Numbers!',
    items: NUMBERS_ITEMS,
  },
  {
    id: 'alphabet',
    title: 'Alphabet',
    tagline: 'A to Z Phonics',
    color: '#8B5CF6',
    bgColor: '#EDE9FE',
    borderColor: '#C4B5FD',
    welcomeSpeech: 'Let us learn the A B C Alphabet!',
    items: ALPHABET_ITEMS,
  },
  {
    id: 'animals',
    title: 'Animals',
    tagline: '24 Cute Friends',
    color: '#16A34A',
    bgColor: '#DCFCE7',
    borderColor: '#86EFAC',
    welcomeSpeech: 'Let us meet cute Animals!',
    items: ANIMALS_ITEMS,
  },
  {
    id: 'birds',
    title: 'Birds',
    tagline: '18 Flying Friends',
    color: '#0EA5E9',
    bgColor: '#E0F2FE',
    borderColor: '#7DD3FC',
    welcomeSpeech: 'Let us discover Birds!',
    items: BIRDS_ITEMS,
  },
  {
    id: 'body',
    title: 'Body Parts',
    tagline: '12 Body Parts',
    color: '#F97316',
    bgColor: '#FFEDD5',
    borderColor: '#FDBA74',
    welcomeSpeech: 'Let us learn Body Parts!',
    items: BODY_PARTS_ITEMS,
  },
  {
    id: 'vehicles',
    title: 'Vehicles',
    tagline: '40 Zooming Rides',
    color: '#EF4444',
    bgColor: '#FEE2E2',
    borderColor: '#FCA5A5',
    welcomeSpeech: 'Let us play with Vehicles!',
    subGroups: ['All', 'Road', 'Emergency', 'Construction', 'Air', 'Water', 'Railway'],
    items: VEHICLES_ITEMS,
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);
