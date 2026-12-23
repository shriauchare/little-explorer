import React from 'react';
import Svg, { Path, Text as SvgText, G, Circle } from 'react-native-svg';
import { LearningItem } from '../../data/types';

interface Props {
  item: LearningItem;
  size: number;
}

const STAR_PATH =
  'M 0 -11 L 3.2 -3.6 L 11 -3.2 L 5 1.9 L 6.9 9.7 L 0 5.4 L -6.9 9.7 L -5 1.9 L -11 -3.2 L -3.2 -3.6 Z';

export const NumberArt: React.FC<Props> = ({ item, size }) => {
  const count = item.count ?? 1;
  const stars: Array<{ x: number; y: number }> = [];

  if (count <= 5) {
    const spacing = 26;
    const startX = 80 - ((count - 1) * spacing) / 2;
    for (let i = 0; i < count; i++) {
      stars.push({ x: startX + i * spacing, y: 132 });
    }
  } else {
    const topRow = Math.ceil(count / 2);
    const botRow = count - topRow;
    const spacing = 26;
    const topStart = 80 - ((topRow - 1) * spacing) / 2;
    const botStart = 80 - ((botRow - 1) * spacing) / 2;
    for (let i = 0; i < topRow; i++) {
      stars.push({ x: topStart + i * spacing, y: 118 });
    }
    for (let i = 0; i < botRow; i++) {
      stars.push({ x: botStart + i * spacing, y: 142 });
    }
  }

  return (
    <Svg width={size} height={size} viewBox="0 0 160 160">
      {/* Soft circle backdrop behind numeral */}
      <Circle cx="80" cy="58" r="46" fill="#FFFFFF" opacity={0.85} />
      <SvgText
        x="80"
        y="80"
        textAnchor="middle"
        fontSize="68"
        fontWeight="900"
        fill={item.color}
        stroke="#FFFFFF"
        strokeWidth={2}
      >
        {String(count)}
      </SvgText>

      {/* Countable golden stars */}
      {stars.map((pos, idx) => (
        <G key={idx} transform={`translate(${pos.x}, ${pos.y})`}>
          <Path
            d={STAR_PATH}
            fill="#FBBF24"
            stroke="#D97706"
            strokeWidth={1.6}
          />
          <Circle cx="-2" cy="-2" r="1.3" fill="#FFFBEB" />
        </G>
      ))}
    </Svg>
  );
};
