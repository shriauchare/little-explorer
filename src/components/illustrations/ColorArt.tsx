import React from 'react';
import Svg, { Circle, Ellipse, Path, G } from 'react-native-svg';
import { LearningItem } from '../../data/types';

interface Props {
  item: LearningItem;
  size: number;
}

export const ColorArt: React.FC<Props> = ({ item, size }) => {
  const isWhite = item.id === 'color-white';
  const isBlack = item.id === 'color-black';
  const fill = isWhite ? '#FFFFFF' : item.color;
  const stroke = isWhite ? '#CBD5E1' : item.accentColor || '#1E293B';
  const eyeColor = isBlack ? '#F8FAFC' : '#1E293B';
  const pupilHighlight = isBlack ? '#334155' : '#FFFFFF';
  const cheekColor = isBlack ? '#F472B6' : '#FB7185';

  return (
    <Svg width={size} height={size} viewBox="0 0 160 160">
      {/* Cute organic paint splash body */}
      <G>
        <Circle cx="36" cy="44" r="14" fill={fill} stroke={stroke} strokeWidth={isWhite ? 3 : 0} />
        <Circle cx="128" cy="40" r="11" fill={fill} stroke={stroke} strokeWidth={isWhite ? 3 : 0} />
        <Circle cx="136" cy="112" r="13" fill={fill} stroke={stroke} strokeWidth={isWhite ? 3 : 0} />
        <Circle cx="26" cy="110" r="10" fill={fill} stroke={stroke} strokeWidth={isWhite ? 3 : 0} />
        <Path
          d="M80 22 C112 22, 134 48, 132 82 C130 116, 108 138, 80 138 C52 138, 28 116, 28 82 C28 48, 48 22, 80 22 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={isWhite ? 3.5 : 2}
        />
        {/* Glossy highlight */}
        <Ellipse
          cx="60"
          cy="48"
          rx="14"
          ry="7"
          transform="rotate(-25 60 48)"
          fill="#FFFFFF"
          opacity={isWhite ? 0.6 : 0.35}
        />
        {/* Kawaii smiling face */}
        <Circle cx="62" cy="80" r="7.5" fill={eyeColor} />
        <Circle cx="98" cy="80" r="7.5" fill={eyeColor} />
        <Circle cx="64.5" cy="77.5" r="2.6" fill={pupilHighlight} />
        <Circle cx="100.5" cy="77.5" r="2.6" fill={pupilHighlight} />
        <Ellipse cx="50" cy="91" rx="8" ry="4.5" fill={cheekColor} opacity={0.55} />
        <Ellipse cx="110" cy="91" rx="8" ry="4.5" fill={cheekColor} opacity={0.55} />
        <Path
          d="M68 95 Q80 109 92 95"
          stroke={eyeColor}
          strokeWidth={4.5}
          strokeLinecap="round"
          fill="none"
        />
      </G>
    </Svg>
  );
};
