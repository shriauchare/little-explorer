import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { CATEGORY_MAP } from '../data/catalog';
import { CategoryId, LearningItem } from '../data/types';
import { ItemIllustration } from '../components/illustrations/ItemIllustration';
import { BouncyCard } from '../components/BouncyCard';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { SpeakerButton } from '../components/SpeakerButton';
import { playItemSfx, playSfx, speak, stopSpeech } from '../services/audio';

interface Props {
  categoryId: CategoryId;
  choiceCount: 2 | 4;
  onBack: () => void;
  onSwitchToLearn: (categoryId: CategoryId) => void;
  onEarnStar: () => void;
}

interface QuizQuestion {
  target: LearningItem;
  options: LearningItem[];
}

const QUESTIONS_PER_ROUND = 5;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateRound(
  items: LearningItem[],
  choiceCount: 2 | 4
): QuizQuestion[] {
  const targets = shuffle(items).slice(0, Math.min(QUESTIONS_PER_ROUND, items.length));
  return targets.map((target) => {
    const distractors = shuffle(items.filter((i) => i.id !== target.id)).slice(
      0,
      Math.min(choiceCount - 1, items.length - 1)
    );
    return {
      target,
      options: shuffle([target, ...distractors]),
    };
  });
}

export const QuizScreen: React.FC<Props> = ({
  categoryId,
  choiceCount,
  onBack,
  onSwitchToLearn,
  onEarnStar,
}) => {
  const category = CATEGORY_MAP[categoryId];
  const { width } = useWindowDimensions();
  const [selectedGroup, setSelectedGroup] = useState<string>('All');

  const pool = useMemo(() => {
    if (!category.subGroups || selectedGroup === 'All') {
      return category.items;
    }
    return category.items.filter((it) => it.subGroup === selectedGroup);
  }, [category, selectedGroup]);

  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    generateRound(pool, choiceCount)
  );
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);
  const [roundDone, setRoundDone] = useState(false);
  const [wiggleMap, setWiggleMap] = useState<Record<string, number>>({});
  const [popId, setPopId] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState<string | null>(null);

  const current = questions[step];
  const artSize = choiceCount === 2 ? Math.min(165, width * 0.34) : Math.min(126, width * 0.26);

  const resetWithPool = useCallback(
    (nextPool: LearningItem[]) => {
      setQuestions(generateRound(nextPool, choiceCount));
      setStep(0);
      setSolved(false);
      setRoundDone(false);
      setWiggleMap({});
      setPopId(null);
      setFeedbackText(null);
    },
    [choiceCount]
  );

  const speakPrompt = useCallback(() => {
    if (current && !roundDone) {
      speak(current.target.quizPrompt);
    }
  }, [current, roundDone]);

  useEffect(() => {
    if (roundDone) return;
    const timer = setTimeout(() => {
      speakPrompt();
    }, 240);
    return () => {
      clearTimeout(timer);
      stopSpeech();
    };
  }, [step, roundDone, speakPrompt]);

  const handleGroupChange = (grp: string) => {
    playSfx('pop');
    setSelectedGroup(grp);
    const nextPool =
      grp === 'All'
        ? category.items
        : category.items.filter((it) => it.subGroup === grp);
    resetWithPool(nextPool);
  };

  const handleOptionPress = (option: LearningItem) => {
    if (solved || roundDone) return;

    if (option.id === current.target.id) {
      setSolved(true);
      setPopId(option.id);
      setFeedbackText(`⭐ ${option.name}!`);
      onEarnStar();
      playSfx('correct');
      speak(option.praiseSpeech);

      setTimeout(() => {
        if (step + 1 >= questions.length) {
          setRoundDone(true);
          playSfx('fanfare');
          speak('Hooray! You earned 5 stars! Great job!');
        } else {
          setStep((s) => s + 1);
          setSolved(false);
          setPopId(null);
          setFeedbackText(null);
          setWiggleMap({});
        }
      }, 1550);
    } else {
      setWiggleMap((prev) => ({
        ...prev,
        [option.id]: (prev[option.id] || 0) + 1,
      }));
      setFeedbackText('Oops! Try again 😊');
      playSfx('tryAgain');
      speak('Oops! Try again!');
    }
  };

  if (roundDone) {
    return (
      <View style={[styles.root, { backgroundColor: '#FEF9C3' }]}>
        <ConfettiBurst visible />
        <View style={styles.celebrateBox}>
          <Text style={styles.trophy}>🏆</Text>
          <Text style={styles.celebrateTitle}>Awesome Job!</Text>
          <Text style={styles.celebrateSub}>
            You finished the {category.title} game!
          </Text>
          <View style={styles.starsRowBig}>
            {questions.map((_, i) => (
              <Text key={i} style={styles.bigStar}>
                ⭐
              </Text>
            ))}
          </View>

          <View style={styles.celebrateActions}>
            <Pressable
              onPress={() => {
                playSfx('pop');
                resetWithPool(pool);
              }}
              style={[styles.primaryBtn, { backgroundColor: '#10B981' }]}
            >
              <Text style={styles.primaryBtnText}>🔄 Play Again</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                stopSpeech();
                playSfx('pop');
                onSwitchToLearn(categoryId);
              }}
              style={[styles.primaryBtn, { backgroundColor: '#3B82F6' }]}
            >
              <Text style={styles.primaryBtnText}>📖 Learn More</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                stopSpeech();
                playSfx('pop');
                onBack();
              }}
              style={[styles.primaryBtn, { backgroundColor: '#64748B' }]}
            >
              <Text style={styles.primaryBtnText}>🏠 Home</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: category.bgColor }]}>
      <ConfettiBurst visible={solved} />
      <View style={styles.container}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Pressable
            onPress={() => {
              stopSpeech();
              playSfx('pop');
              onBack();
            }}
            style={styles.navPill}
          >
            <Text style={styles.navPillText}>← Home</Text>
          </Pressable>

          <View style={styles.progressStars}>
            {questions.map((_, idx) => {
              const earned = idx < step || (idx === step && solved);
              return (
                <Text
                  key={idx}
                  style={[styles.progressStar, !earned && styles.progressStarEmpty]}
                >
                  ⭐
                </Text>
              );
            })}
          </View>

          <Pressable
            onPress={() => {
              stopSpeech();
              playSfx('pop');
              onSwitchToLearn(categoryId);
            }}
            style={styles.learnPill}
          >
            <Text style={styles.learnPillText}>📖 Learn</Text>
          </Pressable>
        </View>

        {/* Optional Sub-Group Filter Bar for Vehicles */}
        {category.subGroups && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.groupScroll}
            contentContainerStyle={styles.groupRow}
          >
            {category.subGroups.map((grp) => {
              const active = grp === selectedGroup;
              return (
                <Pressable
                  key={grp}
                  onPress={() => handleGroupChange(grp)}
                  style={[
                    styles.groupChip,
                    active && { backgroundColor: category.color, borderColor: category.color },
                  ]}
                >
                  <Text style={[styles.groupChipText, active && styles.groupChipTextActive]}>
                    {grp}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        )}

        {/* Voice Prompt Banner */}
        <View style={styles.promptCard}>
          <Text style={styles.promptText}>{current.target.quizPrompt}</Text>
          <View style={styles.promptActions}>
            <SpeakerButton
              label="Listen Again"
              color={category.color}
              onPress={() => {
                playSfx('pop');
                speakPrompt();
              }}
            />
            {current.target.sfxKey ? (
              <Pressable
                onPress={() => playItemSfx(current.target.sfxKey)}
                accessibilityRole="button"
                accessibilityLabel="Play sound clue"
                style={[styles.clueBtn, { borderColor: category.color }]}
              >
                <Text style={styles.clueEmoji}>🎵</Text>
                <Text style={[styles.clueText, { color: category.color }]}>
                  Sound Clue
                </Text>
              </Pressable>
            ) : null}
          </View>
          {feedbackText ? (
            <Text
              style={[
                styles.feedbackBanner,
                solved ? styles.feedbackGood : styles.feedbackRetry,
              ]}
            >
              {feedbackText}
            </Text>
          ) : null}
        </View>

        {/* Option Cards Grid */}
        <View style={styles.optionsGrid}>
          {current.options.map((opt) => {
            const isCorrectRevealed = solved && opt.id === current.target.id;
            return (
              <View
                key={opt.id}
                style={[
                  styles.optionCell,
                  choiceCount === 2 && styles.optionCellTwo,
                ]}
              >
                <BouncyCard
                  onPress={() => handleOptionPress(opt)}
                  disabled={solved}
                  accessibilityLabel={opt.name}
                  wiggleTrigger={wiggleMap[opt.id] || 0}
                  popTrigger={popId === opt.id ? 1 : 0}
                  style={[
                    styles.optionCard,
                    {
                      borderColor: isCorrectRevealed ? '#22C55E' : '#FFFFFF',
                      backgroundColor: isCorrectRevealed ? '#DCFCE7' : '#FFFFFF',
                    },
                  ]}
                >
                  <ItemIllustration item={opt} size={artSize} />
                  {isCorrectRevealed && (
                    <Text style={styles.revealedLabel}>{opt.name}</Text>
                  )}
                </BouncyCard>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    maxWidth: 680,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  navPill: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    elevation: 2,
  },
  navPillText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#334155',
  },
  progressStars: {
    flexDirection: 'row',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  progressStar: {
    fontSize: 20,
  },
  progressStarEmpty: {
    opacity: 0.25,
  },
  learnPill: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    elevation: 2,
  },
  learnPillText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  groupScroll: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: 10,
  },
  groupRow: {
    gap: 8,
    paddingVertical: 2,
  },
  groupChip: {
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderWidth: 2,
    borderColor: 'rgba(148,163,184,0.35)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  groupChipText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#334155',
  },
  groupChipTextActive: {
    color: '#FFFFFF',
  },
  promptCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  promptText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 10,
  },
  promptActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  clueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 999,
    borderWidth: 2.5,
    backgroundColor: '#FFFFFF',
    gap: 6,
  },
  clueEmoji: {
    fontSize: 19,
  },
  clueText: {
    fontSize: 16,
    fontWeight: '900',
  },
  feedbackBanner: {
    marginTop: 8,
    fontSize: 17,
    fontWeight: '900',
  },
  feedbackGood: {
    color: '#15803D',
  },
  feedbackRetry: {
    color: '#D97706',
  },
  optionsGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -7,
    alignContent: 'center',
  },
  optionCell: {
    width: '50%',
    height: '48%',
    minHeight: 155,
    padding: 7,
  },
  optionCellTwo: {
    width: '50%',
    height: '72%',
    minHeight: 220,
  },
  optionCard: {
    flex: 1,
    borderRadius: 28,
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    shadowColor: '#0F172A',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  revealedLabel: {
    marginTop: 6,
    fontSize: 19,
    fontWeight: '900',
    color: '#15803D',
    textAlign: 'center',
  },
  celebrateBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    maxWidth: 500,
    width: '100%',
    alignSelf: 'center',
  },
  trophy: {
    fontSize: 96,
    marginBottom: 10,
  },
  celebrateTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: '#B45309',
  },
  celebrateSub: {
    fontSize: 18,
    fontWeight: '700',
    color: '#78350F',
    marginTop: 6,
    textAlign: 'center',
  },
  starsRowBig: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 22,
  },
  bigStar: {
    fontSize: 40,
  },
  celebrateActions: {
    width: '100%',
    gap: 12,
    marginTop: 8,
  },
  primaryBtn: {
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },
});
