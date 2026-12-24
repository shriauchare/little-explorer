import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { CATEGORY_MAP } from '../data/catalog';
import { CategoryId } from '../data/types';
import { ItemIllustration } from '../components/illustrations/ItemIllustration';
import { BouncyCard } from '../components/BouncyCard';
import { SpeakerButton } from '../components/SpeakerButton';
import { playItemSfx, playSfx, speakThenPlaySfx, stopSpeech } from '../services/audio';

interface Props {
  categoryId: CategoryId;
  onBack: () => void;
  onStartQuiz: (categoryId: CategoryId) => void;
}

export const LearnScreen: React.FC<Props> = ({
  categoryId,
  onBack,
  onStartQuiz,
}) => {
  const category = CATEGORY_MAP[categoryId];
  const { width, height } = useWindowDimensions();
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [index, setIndex] = useState(0);
  const [popCount, setPopCount] = useState(0);

  const items = useMemo(() => {
    if (!category.subGroups || selectedGroup === 'All') {
      return category.items;
    }
    return category.items.filter((it) => it.subGroup === selectedGroup);
  }, [category, selectedGroup]);

  const safeIndex = Math.min(index, Math.max(0, items.length - 1));
  const item = items[safeIndex];
  const artSize = Math.min(210, Math.max(140, Math.min(width * 0.42, height * 0.24)));

  // Group items into 2-row columns for the bottom quick picker
  const thumbColumns = useMemo(() => {
    const half = Math.ceil(items.length / 2);
    const cols: Array<Array<{ item: typeof items[number]; idx: number }>> = [];
    for (let c = 0; c < half; c++) {
      const col: Array<{ item: typeof items[number]; idx: number }> = [
        { item: items[c], idx: c },
      ];
      if (c + half < items.length) {
        col.push({ item: items[c + half], idx: c + half });
      }
      cols.push(col);
    }
    return cols;
  }, [items]);

  useEffect(() => {
    if (!item) return;
    const timer = setTimeout(() => {
      speakThenPlaySfx(item.learnSpeech, item.sfxKey);
    }, 180);
    return () => {
      clearTimeout(timer);
      stopSpeech();
    };
  }, [item]);

  const handleCardTap = () => {
    setPopCount((c) => c + 1);
    playSfx('pop');
    speakThenPlaySfx(item.learnSpeech, item.sfxKey);
  };

  const goPrev = () => {
    playSfx('pop');
    setIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const goNext = () => {
    playSfx('pop');
    setIndex((prev) => (prev >= items.length - 1 ? 0 : prev + 1));
  };

  return (
    <View style={[styles.root, { backgroundColor: item.bgColor }]}>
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

          <Text style={[styles.catHeader, { color: category.color }]}>
            {category.title}
          </Text>

          <Pressable
            onPress={() => {
              stopSpeech();
              playSfx('pop');
              onStartQuiz(categoryId);
            }}
            style={[styles.quizPill, { backgroundColor: '#10B981' }]}
          >
            <Text style={styles.quizPillText}>🎯 Guess</Text>
          </Pressable>
        </View>

        {/* Sub-Group Filter Bar (e.g., Vehicles: All, Road, Emergency, Construction, Air, Water, Railway) */}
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
                  onPress={() => {
                    playSfx('pop');
                    setSelectedGroup(grp);
                    setIndex(0);
                  }}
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

        {/* Main Flashcard — expands cleanly to fill available vertical space */}
        <View style={styles.cardStage}>
          <BouncyCard
            onPress={handleCardTap}
            popTrigger={popCount}
            accessibilityLabel={`${item.name} - Tap to hear`}
            style={[styles.flashcard, { borderColor: item.color }]}
          >
            {item.subGroup ? (
              <View style={[styles.groupBadge, { backgroundColor: item.bgColor }]}>
                <Text style={[styles.groupBadgeText, { color: item.color }]}>
                  {item.subGroup}
                </Text>
              </View>
            ) : null}

            {item.soundText ? (
              <View style={[styles.soundChip, { backgroundColor: item.bgColor }]}>
                <Text style={[styles.soundChipText, { color: item.color }]}>
                  {item.soundText}
                </Text>
              </View>
            ) : null}

            <ItemIllustration item={item} size={artSize} />

            <Text style={[styles.itemName, { color: item.color }]}>
              {item.name}
            </Text>
            {item.localName ? (
              <Text style={styles.localName}>{item.localName}</Text>
            ) : null}
            <Text style={styles.itemSubtitle}>{item.subtitle}</Text>

            <View style={styles.speakerWrap}>
              <SpeakerButton
                label="Tap to Hear"
                color={item.color}
                onPress={handleCardTap}
              />
              {item.sfxKey ? (
                <Pressable
                  onPress={() => {
                    setPopCount((c) => c + 1);
                    playItemSfx(item.sfxKey);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`Play ${item.name} sound effect`}
                  style={[styles.sfxBtn, { borderColor: item.color }]}
                >
                  <Text style={styles.sfxBtnEmoji}>🎵</Text>
                  <Text style={[styles.sfxBtnText, { color: item.color }]}>
                    {item.soundText || 'Sound!'}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          </BouncyCard>
        </View>

        {/* Interactive Activity & Fun Panel (fills the middle area meaningfully!) */}
        <View style={styles.activityPanel}>
          {/* Category-specific interactive chips */}
          {item.category === 'alphabet' && item.exampleWord ? (
            <View style={styles.spellRow}>
              {item.exampleWord
                .toUpperCase()
                .replace(/\s+/g, '')
                .split('')
                .map((ch, i) => (
                  <Pressable
                    key={`${ch}-${i}`}
                    onPress={handleCardTap}
                    style={[
                      styles.letterTile,
                      i === 0 && { backgroundColor: item.color, borderColor: item.color },
                    ]}
                  >
                    <Text
                      style={[
                        styles.letterTileText,
                        i === 0 && { color: '#FFFFFF' },
                      ]}
                    >
                      {ch}
                    </Text>
                  </Pressable>
                ))}
            </View>
          ) : item.category === 'numbers' && item.count ? (
            <View style={styles.spellRow}>
              {Array.from({ length: item.count }, (_, i) => i + 1).map((n) => (
                <Pressable
                  key={n}
                  onPress={handleCardTap}
                  style={[styles.countBubble, { backgroundColor: item.color }]}
                >
                  <Text style={styles.countBubbleText}>{n}</Text>
                </Pressable>
              ))}
            </View>
          ) : item.funTip ? (
            <Pressable onPress={handleCardTap} style={styles.tipRow}>
              <Text style={styles.tipEmoji}>✨</Text>
              <Text style={styles.tipText}>{item.funTip}</Text>
            </Pressable>
          ) : null}
        </View>

        {/* Prev / Next Controls */}
        <View style={styles.controlsRow}>
          <Pressable
            onPress={goPrev}
            accessibilityRole="button"
            accessibilityLabel="Previous item"
            style={[styles.arrowBtn, { borderColor: category.color }]}
          >
            <Text style={[styles.arrowText, { color: category.color }]}>◀</Text>
          </Pressable>

          <Text style={styles.counterText}>
            {safeIndex + 1} / {items.length}
          </Text>

          <Pressable
            onPress={goNext}
            accessibilityRole="button"
            accessibilityLabel="Next item"
            style={[styles.arrowBtn, { borderColor: category.color }]}
          >
            <Text style={[styles.arrowText, { color: category.color }]}>▶</Text>
          </Pressable>
        </View>

        {/* 2-Row Quick Picker Strip */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.thumbScroll}
          contentContainerStyle={styles.thumbStrip}
        >
          {thumbColumns.map((col, colIdx) => (
            <View key={colIdx} style={styles.thumbColumn}>
              {col.map(({ item: it, idx }) => {
                const active = idx === safeIndex;
                return (
                  <Pressable
                    key={it.id}
                    onPress={() => {
                      playSfx('pop');
                      setIndex(idx);
                    }}
                    style={[
                      styles.thumb,
                      {
                        backgroundColor: active ? '#FFFFFF' : 'rgba(255,255,255,0.75)',
                        borderColor: active ? it.color : 'transparent',
                      },
                    ]}
                  >
                    <ItemIllustration item={it} size={36} />
                    <Text
                      style={[styles.thumbLabel, active && { color: it.color }]}
                      numberOfLines={1}
                    >
                      {it.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </ScrollView>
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
    maxWidth: 700,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  navPill: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  navPillText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#334155',
  },
  catHeader: {
    fontSize: 22,
    fontWeight: '900',
  },
  quizPill: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  quizPillText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  groupScroll: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: 8,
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
  cardStage: {
    flex: 1,
    minHeight: 280,
  },
  flashcard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    shadowColor: '#0F172A',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  groupBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  groupBadgeText: {
    fontSize: 12,
    fontWeight: '900',
  },
  soundChip: {
    position: 'absolute',
    top: 14,
    right: 14,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  soundChipText: {
    fontSize: 14,
    fontWeight: '900',
  },
  itemName: {
    fontSize: 34,
    fontWeight: '900',
    marginTop: 4,
    textAlign: 'center',
  },
  localName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#334155',
    marginTop: 2,
  },
  itemSubtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 2,
    textAlign: 'center',
  },
  speakerWrap: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  sfxBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 999,
    borderWidth: 2.5,
    backgroundColor: '#FFFFFF',
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  sfxBtnEmoji: {
    fontSize: 19,
  },
  sfxBtnText: {
    fontSize: 17,
    fontWeight: '900',
  },
  activityPanel: {
    marginTop: 10,
    gap: 8,
  },
  spellRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  letterTile: {
    minWidth: 32,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  letterTileText: {
    fontSize: 17,
    fontWeight: '900',
    color: '#334155',
  },
  countBubble: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBubbleText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 8,
  },
  tipEmoji: {
    fontSize: 18,
  },
  tipText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#334155',
    textAlign: 'center',
    flexShrink: 1,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingHorizontal: 18,
  },
  arrowBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  arrowText: {
    fontSize: 22,
    fontWeight: '900',
  },
  counterText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#334155',
  },
  thumbScroll: {
    flexGrow: 0,
    flexShrink: 0,
    marginTop: 8,
  },
  thumbStrip: {
    paddingVertical: 4,
    paddingHorizontal: 2,
    alignItems: 'flex-start',
    gap: 8,
  },
  thumbColumn: {
    gap: 8,
  },
  thumb: {
    width: 72,
    height: 66,
    borderRadius: 16,
    borderWidth: 2.5,
    paddingVertical: 4,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#475569',
    marginTop: 2,
  },
});
