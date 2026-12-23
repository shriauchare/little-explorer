import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { VOICE_PROFILES } from '../data/catalog';
import { VoiceId } from '../data/types';
import { playSfx, setActiveVoice } from '../services/audio';

interface Props {
  activeVoice: VoiceId;
  onChangeVoice: (voice: VoiceId) => void;
  compact?: boolean;
}

export const VoiceSwitcher: React.FC<Props> = ({
  activeVoice,
  onChangeVoice,
  compact = false,
}) => {
  const handleSelect = (voiceId: VoiceId) => {
    playSfx('pop');
    setActiveVoice(voiceId, true);
    onChangeVoice(voiceId);
  };

  return (
    <View style={[styles.wrap, compact && styles.wrapCompact]}>
      {!compact && <Text style={styles.heading}>🎙️ Choose Voice:</Text>}
      <View style={styles.row}>
        {VOICE_PROFILES.map((v) => {
          const selected = v.id === activeVoice;
          return (
            <Pressable
              key={v.id}
              onPress={() => handleSelect(v.id)}
              accessibilityRole="button"
              accessibilityLabel={`Switch voice to ${v.label}`}
              style={[
                styles.pill,
                compact && styles.pillCompact,
                selected && styles.pillActive,
              ]}
            >
              <Text style={styles.emoji}>{v.emoji}</Text>
              <View>
                <Text
                  style={[
                    styles.label,
                    compact && styles.labelCompact,
                    selected && styles.labelActive,
                  ]}
                >
                  {v.label}
                </Text>
                {!compact && (
                  <Text
                    style={[styles.desc, selected && styles.descActive]}
                    numberOfLines={1}
                  >
                    {v.description}
                  </Text>
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  wrapCompact: {
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 18,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 0,
    borderWidth: 1.5,
  },
  heading: {
    fontSize: 13,
    fontWeight: '800',
    color: '#475569',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    flex: 1,
    minWidth: 110,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  pillCompact: {
    minWidth: 72,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 14,
  },
  pillActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  emoji: {
    fontSize: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '900',
    color: '#334155',
  },
  labelCompact: {
    fontSize: 13,
  },
  labelActive: {
    color: '#1D4ED8',
  },
  desc: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },
  descActive: {
    color: '#2563EB',
  },
});
