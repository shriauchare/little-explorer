import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { CATEGORIES } from '../data/catalog';
import { CategoryId, VoiceId } from '../data/types';
import { ItemIllustration } from '../components/illustrations/ItemIllustration';
import { BouncyCard } from '../components/BouncyCard';
import { VoiceSwitcher } from '../components/VoiceSwitcher';
import {
  isSoundEnabled,
  playSfx,
  setSoundEnabled,
  speak,
} from '../services/audio';

interface Props {
  totalStars: number;
  activeVoice: VoiceId;
  onChangeVoice: (voice: VoiceId) => void;
  onStartLearn: (categoryId: CategoryId) => void;
  onStartQuiz: (categoryId: CategoryId, choiceCount: 2 | 4) => void;
}

export const HomeScreen: React.FC<Props> = ({
  totalStars,
  activeVoice,
  onChangeVoice,
  onStartLearn,
  onStartQuiz,
}) => {
  const { width } = useWindowDimensions();
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn');
  const [choiceCount, setChoiceCount] = useState<2 | 4>(4);
  const [soundOn, setSoundOn] = useState(isSoundEnabled());

  const isWide = width >= 720;
  const maxContentWidth = 860;

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) {
      playSfx('pop');
      speak('Sound on!');
    }
  };

  const handleSelectCategory = (categoryId: CategoryId, welcome: string) => {
    playSfx('pop');
    if (mode === 'learn') {
      speak(welcome);
      onStartLearn(categoryId);
    } else {
      onStartQuiz(categoryId, choiceCount);
    }
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[
        styles.content,
        { maxWidth: maxContentWidth, alignSelf: 'center', width: '100%' },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Little Explorer</Text>
          <Text style={styles.subtitle}>Tap, listen & play!</Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.starBadge}>
            <Text style={styles.starEmoji}>⭐</Text>
            <Text style={styles.starCount}>{totalStars}</Text>
          </View>
          <Pressable
            onPress={toggleSound}
            style={[styles.soundToggle, !soundOn && styles.soundToggleOff]}
            accessibilityLabel="Toggle sound"
          >
            <Text style={styles.soundIcon}>{soundOn ? '🔊' : '🔇'}</Text>
          </Pressable>
        </View>
      </View>

      {/* Learn vs Guess & Select Mode Switcher */}
      <View style={styles.modeCard}>
        <View style={styles.modeRow}>
          <Pressable
            onPress={() => {
              playSfx('pop');
              setMode('learn');
              speak('Learn mode! Pick a world to explore.');
            }}
            style={[
              styles.modePill,
              mode === 'learn' && styles.modePillActiveLearn,
            ]}
          >
            <Text style={styles.modeEmoji}>📖</Text>
            <Text
              style={[
                styles.modeLabel,
                mode === 'learn' && styles.modeLabelActive,
              ]}
            >
              1. Learn
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              playSfx('pop');
              setMode('quiz');
              speak('Guess and select! Pick a world to play.');
            }}
            style={[
              styles.modePill,
              mode === 'quiz' && styles.modePillActiveQuiz,
            ]}
          >
            <Text style={styles.modeEmoji}>🎯</Text>
            <Text
              style={[
                styles.modeLabel,
                mode === 'quiz' && styles.modeLabelActive,
              ]}
            >
              2. Guess & Select
            </Text>
          </Pressable>
        </View>

        {mode === 'quiz' && (
          <View style={styles.difficultyRow}>
            <Text style={styles.difficultyLabel}>Cards per question:</Text>
            <Pressable
              onPress={() => {
                playSfx('pop');
                setChoiceCount(2);
              }}
              style={[
                styles.diffChip,
                choiceCount === 2 && styles.diffChipActive,
              ]}
            >
              <Text
                style={[
                  styles.diffChipText,
                  choiceCount === 2 && styles.diffChipTextActive,
                ]}
              >
                Easy (2)
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                playSfx('pop');
                setChoiceCount(4);
              }}
              style={[
                styles.diffChip,
                choiceCount === 4 && styles.diffChipActive,
              ]}
            >
              <Text
                style={[
                  styles.diffChipText,
                  choiceCount === 4 && styles.diffChipTextActive,
                ]}
              >
                Fun (4)
              </Text>
            </Pressable>
          </View>
        )}
      </View>

      {/* 4-Voice Audio Selector */}
      <VoiceSwitcher activeVoice={activeVoice} onChangeVoice={onChangeVoice} />

      {/* 7 Worlds Grid */}
      <View style={styles.grid}>
        {CATEGORIES.map((cat) => {
          const previewItem = cat.items[0];
          return (
            <View
              key={cat.id}
              style={[styles.gridItem, isWide && styles.gridItemWide]}
            >
              <BouncyCard
                onPress={() => handleSelectCategory(cat.id, cat.welcomeSpeech)}
                accessibilityLabel={`${cat.title} - ${cat.tagline}`}
                style={[
                  styles.categoryCard,
                  {
                    backgroundColor: cat.bgColor,
                    borderColor: cat.borderColor,
                  },
                ]}
              >
                <View style={styles.artWrap}>
                  <ItemIllustration item={previewItem} size={92} />
                </View>
                <Text style={[styles.catTitle, { color: cat.color }]}>
                  {cat.title}
                </Text>
                <Text style={styles.catTagline}>{cat.tagline}</Text>
                <View
                  style={[styles.actionBadge, { backgroundColor: cat.color }]}
                >
                  <Text style={styles.actionBadgeText}>
                    {mode === 'learn' ? '📖 Learn' : '🎯 Guess'}
                  </Text>
                </View>
              </BouncyCard>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFDF5',
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 34,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#1E293B',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  starBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    borderWidth: 2,
    borderColor: '#FCD34D',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 5,
  },
  starEmoji: {
    fontSize: 18,
  },
  starCount: {
    fontSize: 17,
    fontWeight: '900',
    color: '#B45309',
  },
  soundToggle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0F2FE',
    borderWidth: 2,
    borderColor: '#7DD3FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  soundToggleOff: {
    backgroundColor: '#F1F5F9',
    borderColor: '#CBD5E1',
  },
  soundIcon: {
    fontSize: 20,
  },
  modeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 10,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modePill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 18,
    backgroundColor: '#F8FAFC',
    gap: 8,
  },
  modePillActiveLearn: {
    backgroundColor: '#3B82F6',
  },
  modePillActiveQuiz: {
    backgroundColor: '#10B981',
  },
  modeEmoji: {
    fontSize: 20,
  },
  modeLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#475569',
  },
  modeLabelActive: {
    color: '#FFFFFF',
  },
  difficultyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  difficultyLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  diffChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
  },
  diffChipActive: {
    backgroundColor: '#D1FAE5',
    borderWidth: 1.5,
    borderColor: '#10B981',
  },
  diffChipText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#475569',
  },
  diffChipTextActive: {
    color: '#047857',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -7,
  },
  gridItem: {
    width: '50%',
    padding: 7,
  },
  gridItemWide: {
    width: '33.333%',
  },
  categoryCard: {
    borderRadius: 26,
    borderWidth: 3,
    paddingVertical: 15,
    paddingHorizontal: 12,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  artWrap: {
    marginBottom: 4,
  },
  catTitle: {
    fontSize: 20,
    fontWeight: '900',
    marginTop: 2,
  },
  catTagline: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginTop: 2,
    marginBottom: 10,
  },
  actionBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  actionBadgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});
