import React from 'react';
import Svg, { Circle, Ellipse, Path, Rect, G } from 'react-native-svg';
import { LearningItem } from '../../data/types';

interface Props {
  item: LearningItem;
  size: number;
}

export const BodyArt: React.FC<Props> = ({ item, size }) => {
  switch (item.id) {
    case 'body-head':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Ears */}
          <Circle cx="36" cy="84" r="13" fill="#FDBA74" />
          <Circle cx="124" cy="84" r="13" fill="#FDBA74" />
          {/* Head */}
          <Circle cx="80" cy="84" r="46" fill="#FED7AA" />
          {/* Cute hair */}
          <Path d="M36 74 C36 36, 124 36, 124 74 C110 54, 50 54, 36 74 Z" fill="#78350F" />
          <Path d="M74 38 Q86 24 94 40" fill="#78350F" />
          {/* Face */}
          <Circle cx="64" cy="82" r="5.5" fill="#1E293B" />
          <Circle cx="96" cy="82" r="5.5" fill="#1E293B" />
          <Ellipse cx="52" cy="94" rx="7" ry="4" fill="#FB7185" opacity={0.45} />
          <Ellipse cx="108" cy="94" rx="7" ry="4" fill="#FB7185" opacity={0.45} />
          <Path d="M68 100 Q80 112 92 100" stroke="#9A3412" strokeWidth={3.5} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'body-eyes':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Eyebrows */}
          <Path d="M28 50 Q50 38 72 50" stroke="#78350F" strokeWidth={5} strokeLinecap="round" fill="none" />
          <Path d="M88 50 Q110 38 132 50" stroke="#78350F" strokeWidth={5} strokeLinecap="round" fill="none" />
          {/* Big bright eyes */}
          <Ellipse cx="50" cy="86" rx="28" ry="24" fill="#FFFFFF" stroke="#3B82F6" strokeWidth={4} />
          <Ellipse cx="110" cy="86" rx="28" ry="24" fill="#FFFFFF" stroke="#3B82F6" strokeWidth={4} />
          <Circle cx="52" cy="86" r="14" fill="#2563EB" />
          <Circle cx="108" cy="86" r="14" fill="#2563EB" />
          <Circle cx="52" cy="86" r="7.5" fill="#0F172A" />
          <Circle cx="108" cy="86" r="7.5" fill="#0F172A" />
          <Circle cx="56" cy="81" r="4" fill="#FFFFFF" />
          <Circle cx="112" cy="81" r="4" fill="#FFFFFF" />
        </Svg>
      );

    case 'body-ears':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Cute stylized ear with sound waves */}
          <Path
            d="M54 34 C94 24, 114 54, 108 88 C104 114, 88 134, 68 130 C52 126, 48 110, 56 96 C62 84, 54 72, 48 60 C44 48, 46 38, 54 34 Z"
            fill="#FED7AA"
            stroke="#EA580C"
            strokeWidth={4}
          />
          <Path
            d="M66 56 C84 52, 92 70, 84 88 C78 100, 68 104, 66 94"
            stroke="#EA580C"
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
          />
          {/* Sound waves */}
          <Path d="M120 62 Q132 80 120 98" stroke="#EC4899" strokeWidth={4.5} strokeLinecap="round" fill="none" />
          <Path d="M132 50 Q148 80 132 110" stroke="#F472B6" strokeWidth={4.5} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'body-nose':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Circle cx="80" cy="82" r="54" fill="#FFEDD5" />
          {/* Cute button nose */}
          <Path
            d="M78 36 C78 66, 62 88, 62 98 C62 112, 98 112, 98 98 C98 88, 86 66, 84 36"
            fill="#FDBA74"
            stroke="#EA580C"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <Circle cx="72" cy="100" r="4.5" fill="#9A3412" />
          <Circle cx="88" cy="100" r="4.5" fill="#9A3412" />
          {/* Sparkle */}
          <Circle cx="86" cy="86" r="4" fill="#FFFFFF" opacity={0.8} />
        </Svg>
      );

    case 'body-mouth':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Happy big smile */}
          <Path
            d="M26 70 Q80 56 134 70 Q126 124 80 124 Q34 124 26 70 Z"
            fill="#EF4444"
            stroke="#B91C1C"
            strokeWidth={4}
          />
          {/* White top teeth */}
          <Path d="M40 72 Q80 65 120 72 L116 86 Q80 82 44 86 Z" fill="#FFFFFF" />
          {/* Pink tongue */}
          <Ellipse cx="80" cy="110" rx="24" ry="11" fill="#FB7185" />
        </Svg>
      );

    case 'body-teeth':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Cute smiling shiny tooth */}
          <Path
            d="M52 34 C34 34, 28 56, 36 82 L46 124 C50 136, 66 134, 72 114 L80 102 L88 114 C94 134, 110 136, 114 124 L124 82 C132 56, 126 34, 108 34 C96 34, 88 42, 80 42 C72 42, 64 34, 52 34 Z"
            fill="#FFFFFF"
            stroke="#06B6D4"
            strokeWidth={4.5}
          />
          <Circle cx="66" cy="70" r="5" fill="#1E293B" />
          <Circle cx="94" cy="70" r="5" fill="#1E293B" />
          <Path d="M70 84 Q80 94 90 84" stroke="#0891B2" strokeWidth={3.5} strokeLinecap="round" fill="none" />
          {/* Sparkle */}
          <Path d="M124 34 L127 42 L135 45 L127 48 L124 56 L121 48 L113 45 L121 42 Z" fill="#38BDF8" />
        </Svg>
      );

    case 'body-tongue':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Mouth opening */}
          <Path d="M26 56 Q80 44 134 56 Q128 96 80 96 Q32 96 26 56 Z" fill="#991B1B" />
          <Path d="M38 56 Q80 50 122 56 L118 66 Q80 62 42 66 Z" fill="#FFFFFF" />
          {/* Playful sticking-out tongue */}
          <Path
            d="M52 74 L108 74 L106 108 C106 130, 54 130, 54 108 Z"
            fill="#FB7185"
            stroke="#E11D48"
            strokeWidth={4}
          />
          <Path d="M80 78 L80 112" stroke="#E11D48" strokeWidth={3.5} strokeLinecap="round" />
        </Svg>
      );

    case 'body-hands':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Cute waving hand */}
          <G>
            <Rect x="44" y="42" width="14" height="44" rx="7" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
            <Rect x="62" y="28" width="15" height="54" rx="7.5" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
            <Rect x="81" y="26" width="15" height="56" rx="7.5" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
            <Rect x="100" y="38" width="14" height="46" rx="7" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
            {/* Thumb */}
            <Rect x="24" y="76" width="32" height="15" rx="7.5" transform="rotate(-25 24 76)" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
            {/* Palm */}
            <Rect x="42" y="68" width="74" height="62" rx="28" fill="#FED7AA" stroke="#EA580C" strokeWidth={3} />
            {/* Cute smile on palm */}
            <Circle cx="68" cy="96" r="4" fill="#7C2D12" />
            <Circle cx="90" cy="96" r="4" fill="#7C2D12" />
            <Path d="M70 108 Q79 116 88 108" stroke="#7C2D12" strokeWidth={3} strokeLinecap="round" fill="none" />
          </G>
        </Svg>
      );

    case 'body-fingers':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* 5 colorful finger-puppet style fingers */}
          <Rect x="22" y="64" width="18" height="52" rx="9" fill="#F472B6" />
          <Rect x="46" y="40" width="18" height="76" rx="9" fill="#60A5FA" />
          <Rect x="70" y="28" width="18" height="88" rx="9" fill="#34D399" />
          <Rect x="94" y="38" width="18" height="78" rx="9" fill="#FBBF24" />
          <Rect x="118" y="54" width="18" height="62" rx="9" fill="#A78BFA" />
          {/* Palm base */}
          <Rect x="26" y="96" width="106" height="42" rx="20" fill="#FED7AA" stroke="#EA580C" strokeWidth={3} />
        </Svg>
      );

    case 'body-feet':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Left cute foot */}
          <Ellipse cx="54" cy="98" rx="22" ry="36" fill="#FED7AA" stroke="#EA580C" strokeWidth={3} />
          <Circle cx="40" cy="52" r="8" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
          <Circle cx="52" cy="48" r="6" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
          <Circle cx="63" cy="50" r="5.5" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
          <Circle cx="72" cy="56" r="5" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
          {/* Right cute foot */}
          <Ellipse cx="106" cy="98" rx="22" ry="36" fill="#FED7AA" stroke="#EA580C" strokeWidth={3} />
          <Circle cx="120" cy="52" r="8" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
          <Circle cx="108" cy="48" r="6" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
          <Circle cx="97" cy="50" r="5.5" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
          <Circle cx="88" cy="56" r="5" fill="#FED7AA" stroke="#EA580C" strokeWidth={2.5} />
        </Svg>
      );

    case 'body-hair':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Fluffy curly hair crown */}
          <Circle cx="46" cy="64" r="24" fill="#78350F" />
          <Circle cx="80" cy="48" r="28" fill="#78350F" />
          <Circle cx="114" cy="64" r="24" fill="#78350F" />
          <Circle cx="36" cy="92" r="18" fill="#78350F" />
          <Circle cx="124" cy="92" r="18" fill="#78350F" />
          {/* Face peeking out */}
          <Circle cx="80" cy="96" r="36" fill="#FED7AA" />
          <Circle cx="68" cy="94" r="4.5" fill="#1E293B" />
          <Circle cx="92" cy="94" r="4.5" fill="#1E293B" />
          <Path d="M70 108 Q80 117 90 108" stroke="#9A3412" strokeWidth={3} strokeLinecap="round" fill="none" />
          {/* Cute red hair bow */}
          <Circle cx="108" cy="46" r="8" fill="#EC4899" />
          <Circle cx="122" cy="52" r="8" fill="#EC4899" />
          <Circle cx="115" cy="49" r="5" fill="#FDE047" />
        </Svg>
      );

    default:
      // Heart
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path
            d="M80 134 C80 134, 24 98, 24 60 C24 38, 42 26, 60 26 C70 26, 76 32, 80 40 C84 32, 90 26, 100 26 C118 26, 136 38, 136 60 C136 98, 80 134, 80 134 Z"
            fill="#EF4444"
            stroke="#B91C1C"
            strokeWidth={4}
          />
          <Circle cx="64" cy="68" r="5.5" fill="#1E293B" />
          <Circle cx="96" cy="68" r="5.5" fill="#1E293B" />
          <Circle cx="66" cy="66" r="2" fill="#FFFFFF" />
          <Circle cx="98" cy="66" r="2" fill="#FFFFFF" />
          <Path d="M68 84 Q80 96 92 84" stroke="#7F1D1D" strokeWidth={3.5} strokeLinecap="round" fill="none" />
        </Svg>
      );
  }
};
