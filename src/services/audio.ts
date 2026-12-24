import {
  AudioPlayer,
  createAudioPlayer,
  setAudioModeAsync,
} from 'expo-audio';
import * as Speech from 'expo-speech';
import { VoiceId } from '../data/types';
import { VOICE_CLIPS } from './voiceManifest';
import { ITEM_SFX } from './sfxManifest';

export type SoundEffectName = 'pop' | 'correct' | 'tryAgain' | 'fanfare';

const SOUND_FILES: Record<SoundEffectName, number> = {
  pop: require('../../assets/sounds/pop.wav'),
  correct: require('../../assets/sounds/correct.wav'),
  tryAgain: require('../../assets/sounds/try_again.wav'),
  fanfare: require('../../assets/sounds/fanfare.wav'),
};

const VOICE_GREETINGS: Record<VoiceId, string> = {
  ana: 'Hi! I am Ana!',
  aria: 'Hello! I am Aria!',
  guy: 'Hey there! I am Guy!',
  neerja: 'Hello! I am Neerja!',
};

let audioInitialized = false;
let soundEnabled = true;
let activeVoice: VoiceId = 'ana';

const sfxPlayers: Partial<Record<SoundEffectName, AudioPlayer>> = {};
const itemSfxCache = new Map<string, AudioPlayer>();
const voiceCache = new Map<string, AudioPlayer>();
const MAX_VOICE_CACHE = 24;
const MAX_ITEM_SFX_CACHE = 18;

let currentVoicePlayer: AudioPlayer | null = null;
let currentItemSfxPlayer: AudioPlayer | null = null;
let chainedSfxTimer: ReturnType<typeof setTimeout> | null = null;
let speakSeq = 0;

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  if (!enabled) {
    stopSpeech();
  }
}

export function getActiveVoice(): VoiceId {
  return activeVoice;
}

export function setActiveVoice(voice: VoiceId, announce = true): void {
  activeVoice = voice;
  if (announce && soundEnabled) {
    speak(VOICE_GREETINGS[voice]);
  }
}

async function ensureAudioMode(): Promise<void> {
  if (audioInitialized) return;
  audioInitialized = true;
  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      interruptionMode: 'duckOthers',
    });
  } catch {
    // Web or unsupported platform gracefully ignores audio mode config
  }
}

export async function playSfx(name: SoundEffectName): Promise<void> {
  if (!soundEnabled) return;
  try {
    await ensureAudioMode();
    let player = sfxPlayers[name];
    if (!player) {
      player = createAudioPlayer(SOUND_FILES[name]);
      player.volume = 0.55;
      sfxPlayers[name] = player;
    }
    await player.seekTo(0);
    player.play();
  } catch {
    // Gracefully skip if playback is blocked before first user gesture
  }
}

export async function playItemSfx(sfxKey?: string): Promise<void> {
  if (!soundEnabled || !sfxKey) return;
  const asset = ITEM_SFX[sfxKey];
  if (!asset) return;

  try {
    await ensureAudioMode();
    if (currentItemSfxPlayer) {
      try {
        currentItemSfxPlayer.pause();
      } catch {
        // Ignore
      }
    }

    let player = itemSfxCache.get(sfxKey);
    if (!player) {
      player = createAudioPlayer(asset);
      player.volume = 0.9;
      if (itemSfxCache.size >= MAX_ITEM_SFX_CACHE) {
        const oldestKey = itemSfxCache.keys().next().value;
        if (oldestKey) {
          const oldest = itemSfxCache.get(oldestKey);
          itemSfxCache.delete(oldestKey);
          if (oldest && oldest !== currentItemSfxPlayer) {
            try {
              oldest.remove();
            } catch {
              // Ignore
            }
          }
        }
      }
      itemSfxCache.set(sfxKey, player);
    }

    currentItemSfxPlayer = player;
    await player.seekTo(0);
    player.play();
  } catch {
    // Gracefully skip if audio playback is blocked
  }
}

export function stopSpeech(): void {
  speakSeq += 1;
  if (chainedSfxTimer) {
    clearTimeout(chainedSfxTimer);
    chainedSfxTimer = null;
  }
  try {
    Speech.stop();
  } catch {
    // Ignore
  }
  if (currentVoicePlayer) {
    const active = currentVoicePlayer;
    currentVoicePlayer = null;
    try {
      active.pause();
    } catch {
      // Ignore
    }
  }
  if (currentItemSfxPlayer) {
    const activeSfx = currentItemSfxPlayer;
    currentItemSfxPlayer = null;
    try {
      activeSfx.pause();
    } catch {
      // Ignore
    }
  }
}

async function playBundledVoice(
  text: string,
  voice: VoiceId,
  seq: number
): Promise<boolean> {
  const voiceBank = VOICE_CLIPS[voice];
  const asset = voiceBank ? voiceBank[text] : undefined;
  if (!asset) return false;

  const cacheKey = `${voice}::${text}`;

  try {
    await ensureAudioMode();
    if (seq !== speakSeq) return true;

    let player = voiceCache.get(cacheKey);
    if (!player) {
      player = createAudioPlayer(asset);
      player.volume = 1.0;

      if (voiceCache.size >= MAX_VOICE_CACHE) {
        const oldestKey = voiceCache.keys().next().value;
        if (oldestKey) {
          const oldest = voiceCache.get(oldestKey);
          voiceCache.delete(oldestKey);
          if (oldest && oldest !== currentVoicePlayer) {
            try {
              oldest.remove();
            } catch {
              // Ignore
            }
          }
        }
      }
      voiceCache.set(cacheKey, player);
    }

    if (seq !== speakSeq) return true;

    currentVoicePlayer = player;
    await player.seekTo(0);
    player.play();
    return true;
  } catch {
    return false;
  }
}

export function speak(text: string): void {
  if (!soundEnabled || !text) return;

  stopSpeech();
  const seq = speakSeq;
  const voice = activeVoice;

  playBundledVoice(text, voice, seq).then((played) => {
    if (played || seq !== speakSeq || !soundEnabled) return;
    try {
      Speech.speak(text, {
        language: voice === 'neerja' ? 'en-IN' : 'en-US',
        pitch: 1.0,
        rate: 0.92,
      });
    } catch {
      // Ignore if speech synthesis unavailable
    }
  });
}

/**
 * Speaks the item name (e.g. "Dog!" or "Fire Truck!") and then immediately
 * plays the real recorded animal/bird/vehicle sound effect.
 */
export function speakThenPlaySfx(text: string, sfxKey?: string): void {
  if (!soundEnabled) return;
  if (!sfxKey) {
    speak(text);
    return;
  }

  stopSpeech();
  const seq = speakSeq;
  const voice = activeVoice;

  const triggerSfx = () => {
    if (seq !== speakSeq || !soundEnabled) return;
    playItemSfx(sfxKey);
  };

  playBundledVoice(text, voice, seq).then((played) => {
    if (seq !== speakSeq || !soundEnabled) return;
    if (played) {
      // Short name clips ("Dog!", "Fire Truck!", "Hot Air Balloon!") take ~0.75-1.15s
      const wordCount = text.trim().split(/\s+/).length;
      const delayMs = Math.min(1350, Math.max(800, 620 + wordCount * 240));
      chainedSfxTimer = setTimeout(triggerSfx, delayMs);
      return;
    }
    try {
      Speech.speak(text, {
        language: voice === 'neerja' ? 'en-IN' : 'en-US',
        pitch: 1.0,
        rate: 0.92,
        onDone: triggerSfx,
      });
    } catch {
      triggerSfx();
    }
  });
}
