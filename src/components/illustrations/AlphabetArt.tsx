import React from 'react';
import Svg, { Circle, Rect, Text as SvgText, Path } from 'react-native-svg';
import { LearningItem } from '../../data/types';

interface Props {
  item: LearningItem;
  size: number;
}

const LETTER_BADGE_EMOJI: Record<string, string> = {
  A: '🍎',
  B: '⚽',
  C: '🐱',
  D: '🐶',
  E: '🥚',
  F: '🐟',
  G: '🍇',
  H: '🎩',
  I: '🍦',
  J: '🧃',
  K: '🪁',
  L: '🍃',
  M: '🌙',
  N: '🪺',
  O: '🍊',
  P: '🍕',
  Q: '👑',
  R: '🌈',
  S: '☀️',
  T: '🌳',
  U: '☂️',
  V: '🚐',
  W: '🐳',
  X: '🎹',
  Y: '🧶',
  Z: '🦓',
};

export const AlphabetArt: React.FC<Props> = ({ item, size }) => {
  const letter = item.letter || 'A';
  const icon = LETTER_BADGE_EMOJI[letter] || '⭐';

  return (
    <Svg width={size} height={size} viewBox="0 0 160 160">
      {/* Playful rounded letter block */}
      <Rect
        x="16"
        y="16"
        width="128"
        height="128"
        rx="32"
        fill="#FFFFFF"
        stroke={item.color}
        strokeWidth={5}
      />
      {/* Decorative sparkle corner */}
      <Path d="M36 30 L39 36 L45 39 L39 42 L36 48 L33 42 L27 39 L33 36 Z" fill={item.color} opacity={0.35} />
      {/* Uppercase + lowercase letter */}
      <SvgText
        x="68"
        y="98"
        textAnchor="middle"
        fontSize="68"
        fontWeight="900"
        fill={item.color}
      >
        {letter}
      </SvgText>
      <SvgText
        x="114"
        y="98"
        textAnchor="middle"
        fontSize="44"
        fontWeight="800"
        fill={item.color}
        opacity={0.78}
      >
        {letter.toLowerCase()}
      </SvgText>
      {/* Cute example badge */}
      <Circle cx="122" cy="122" r="24" fill={item.bgColor} stroke={item.color} strokeWidth={3} />
      <SvgText x="122" y="131" textAnchor="middle" fontSize="26">
        {icon}
      </SvgText>
    </Svg>
  );
};
