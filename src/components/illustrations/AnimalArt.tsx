import React from 'react';
import Svg, { Circle, Ellipse, Path, G, Rect } from 'react-native-svg';
import { LearningItem } from '../../data/types';

interface Props {
  item: LearningItem;
  size: number;
}

const KawaiiEyes = ({ y = 76, gap = 18 }: { y?: number; gap?: number }) => (
  <G>
    <Circle cx={80 - gap} cy={y} r="6.2" fill="#1E293B" />
    <Circle cx={80 + gap} cy={y} r="6.2" fill="#1E293B" />
    <Circle cx={80 - gap + 2} cy={y - 2} r="2.2" fill="#FFFFFF" />
    <Circle cx={80 + gap + 2} cy={y - 2} r="2.2" fill="#FFFFFF" />
    <Ellipse cx={80 - gap - 9} cy={y + 10} rx="6.5" ry="3.8" fill="#FB7185" opacity={0.45} />
    <Ellipse cx={80 + gap + 9} cy={y + 10} rx="6.5" ry="3.8" fill="#FB7185" opacity={0.45} />
  </G>
);

export const AnimalArt: React.FC<Props> = ({ item, size }) => {
  switch (item.id) {
    case 'animal-lion':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Fluffy scalloped mane */}
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <Circle
                key={deg}
                cx={80 + Math.cos(rad) * 46}
                cy={82 + Math.sin(rad) * 46}
                r="20"
                fill="#D97706"
              />
            );
          })}
          <Circle cx="46" cy="46" r="14" fill="#FBBF24" />
          <Circle cx="114" cy="46" r="14" fill="#FBBF24" />
          <Circle cx="46" cy="46" r="7" fill="#FDE68A" />
          <Circle cx="114" cy="46" r="7" fill="#FDE68A" />
          <Circle cx="80" cy="84" r="42" fill="#FBBF24" />
          <KawaiiEyes y={78} gap={17} />
          <Ellipse cx="80" cy="95" rx="14" ry="10" fill="#FEF3C7" />
          <Path d="M74 90 L86 90 L80 97 Z" fill="#92400E" />
          <Path d="M72 101 Q80 107 88 101" stroke="#78350F" strokeWidth={3} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-elephant':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Big floppy ears */}
          <Ellipse cx="34" cy="82" rx="28" ry="38" fill="#94A3B8" />
          <Ellipse cx="126" cy="82" rx="28" ry="38" fill="#94A3B8" />
          <Ellipse cx="36" cy="84" rx="18" ry="26" fill="#FBCFE8" />
          <Ellipse cx="124" cy="84" rx="18" ry="26" fill="#FBCFE8" />
          {/* Head */}
          <Circle cx="80" cy="78" r="42" fill="#CBD5E1" />
          <KawaiiEyes y={70} gap={17} />
          {/* Cute curved trunk */}
          <Path
            d="M72 86 C70 112, 74 132, 92 132 C102 132, 104 122, 96 118"
            stroke="#94A3B8"
            strokeWidth={16}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M72 86 C70 112, 74 132, 92 132 C102 132, 104 122, 96 118"
            stroke="#CBD5E1"
            strokeWidth={11}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
      );

    case 'animal-cow':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Little horns */}
          <Path d="M52 44 Q44 26 56 26 Q60 32 60 42" fill="#FDE68A" stroke="#D97706" strokeWidth={2} />
          <Path d="M108 44 Q116 26 104 26 Q100 32 100 42" fill="#FDE68A" stroke="#D97706" strokeWidth={2} />
          {/* Ears */}
          <Ellipse cx="34" cy="64" rx="18" ry="11" transform="rotate(-18 34 64)" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2} />
          <Ellipse cx="126" cy="64" rx="18" ry="11" transform="rotate(18 126 64)" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2} />
          {/* Head */}
          <Circle cx="80" cy="82" r="44" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2.5} />
          {/* Cute black cow spots */}
          <Ellipse cx="58" cy="54" rx="14" ry="10" fill="#1E293B" />
          <Circle cx="106" cy="62" r="10" fill="#1E293B" />
          <KawaiiEyes y={74} gap={17} />
          {/* Pink snout */}
          <Ellipse cx="80" cy="106" rx="28" ry="18" fill="#FBCFE8" />
          <Circle cx="70" cy="103" r="4" fill="#BE185D" />
          <Circle cx="90" cy="103" r="4" fill="#BE185D" />
          <Path d="M72 114 Q80 120 88 114" stroke="#9D174D" strokeWidth={2.8} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-dog':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Floppy ears */}
          <Ellipse cx="34" cy="86" rx="17" ry="34" transform="rotate(14 34 86)" fill="#92400E" />
          <Ellipse cx="126" cy="86" rx="17" ry="34" transform="rotate(-14 126 86)" fill="#92400E" />
          {/* Head */}
          <Circle cx="80" cy="82" r="44" fill="#D97706" />
          <Ellipse cx="62" cy="74" rx="14" ry="16" fill="#FEF3C7" />
          <KawaiiEyes y={74} gap={17} />
          {/* Muzzle + tongue */}
          <Ellipse cx="80" cy="98" rx="20" ry="14" fill="#FEF3C7" />
          <Ellipse cx="80" cy="92" rx="8" ry="6" fill="#1E293B" />
          <Path d="M76 108 Q80 122 84 108" fill="#FB7185" />
          <Path d="M70 103 Q80 111 90 103" stroke="#78350F" strokeWidth={2.8} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-cat':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Pointy ears */}
          <Path d="M40 72 L46 28 L76 52 Z" fill="#FB923C" />
          <Path d="M120 72 L114 28 L84 52 Z" fill="#FB923C" />
          <Path d="M48 64 L51 39 L69 54 Z" fill="#FBCFE8" />
          <Path d="M112 64 L109 39 L91 54 Z" fill="#FBCFE8" />
          {/* Head */}
          <Circle cx="80" cy="88" r="43" fill="#FB923C" />
          {/* Forehead stripes */}
          <Rect x="77" y="47" width="6" height="14" rx="3" fill="#C2410C" />
          <Rect x="67" y="50" width="5" height="10" rx="2.5" fill="#C2410C" />
          <Rect x="88" y="50" width="5" height="10" rx="2.5" fill="#C2410C" />
          <KawaiiEyes y={82} gap={17} />
          {/* Nose & whiskers */}
          <Path d="M74 94 L86 94 L80 100 Z" fill="#F472B6" />
          <Path d="M71 104 Q76 109 80 103 Q84 109 89 104" stroke="#7C2D12" strokeWidth={2.8} strokeLinecap="round" fill="none" />
          <Path d="M24 90 L52 94 M24 102 L52 100 M136 90 L108 94 M136 102 L108 100" stroke="#7C2D12" strokeWidth={2.5} strokeLinecap="round" />
        </Svg>
      );

    case 'animal-monkey':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Round ears */}
          <Circle cx="30" cy="80" r="18" fill="#92400E" />
          <Circle cx="130" cy="80" r="18" fill="#92400E" />
          <Circle cx="30" cy="80" r="10" fill="#FDE68A" />
          <Circle cx="130" cy="80" r="10" fill="#FDE68A" />
          {/* Head */}
          <Circle cx="80" cy="82" r="44" fill="#92400E" />
          {/* Tan face mask */}
          <Circle cx="65" cy="74" r="19" fill="#FDE68A" />
          <Circle cx="95" cy="74" r="19" fill="#FDE68A" />
          <Ellipse cx="80" cy="98" rx="32" ry="22" fill="#FDE68A" />
          <KawaiiEyes y={74} gap={15} />
          <Circle cx="75" cy="92" r="2.6" fill="#78350F" />
          <Circle cx="85" cy="92" r="2.6" fill="#78350F" />
          <Path d="M64 103 Q80 116 96 103" stroke="#78350F" strokeWidth={3.5} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-frog':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Big eyes on top */}
          <Circle cx="52" cy="52" r="22" fill="#22C55E" />
          <Circle cx="108" cy="52" r="22" fill="#22C55E" />
          <Circle cx="52" cy="52" r="14" fill="#FFFFFF" />
          <Circle cx="108" cy="52" r="14" fill="#FFFFFF" />
          <Circle cx="52" cy="52" r="7.5" fill="#1E293B" />
          <Circle cx="108" cy="52" r="7.5" fill="#1E293B" />
          <Circle cx="55" cy="49" r="2.5" fill="#FFFFFF" />
          <Circle cx="111" cy="49" r="2.5" fill="#FFFFFF" />
          {/* Wide smiling face */}
          <Ellipse cx="80" cy="96" rx="52" ry="38" fill="#22C55E" />
          <Ellipse cx="80" cy="108" rx="34" ry="20" fill="#BBF7D0" />
          <Ellipse cx="44" cy="92" rx="8" ry="5" fill="#FB7185" opacity={0.5} />
          <Ellipse cx="116" cy="92" rx="8" ry="5" fill="#FB7185" opacity={0.5} />
          <Path d="M54 96 Q80 118 106 96" stroke="#14532D" strokeWidth={4} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-pig':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Triangle ears */}
          <Path d="M38 66 L36 32 L68 48 Z" fill="#F472B6" />
          <Path d="M122 66 L124 32 L92 48 Z" fill="#F472B6" />
          {/* Head */}
          <Circle cx="80" cy="86" r="45" fill="#F9A8D4" />
          <KawaiiEyes y={74} gap={18} />
          {/* Snout */}
          <Ellipse cx="80" cy="98" rx="22" ry="15" fill="#F472B6" />
          <Ellipse cx="72" cy="98" rx="4" ry="6" fill="#9D174D" />
          <Ellipse cx="88" cy="98" rx="4" ry="6" fill="#9D174D" />
          <Path d="M70 118 Q80 124 90 118" stroke="#9D174D" strokeWidth={3} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-sheep':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Fluffy wool puffs */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <Circle
                key={deg}
                cx={80 + Math.cos(rad) * 42}
                cy={82 + Math.sin(rad) * 40}
                r="22"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth={2}
              />
            );
          })}
          {/* Ears */}
          <Ellipse cx="34" cy="78" rx="14" ry="8" fill="#475569" />
          <Ellipse cx="126" cy="78" rx="14" ry="8" fill="#475569" />
          {/* Dark friendly face */}
          <Ellipse cx="80" cy="88" rx="32" ry="34" fill="#475569" />
          {/* Top wool tuft */}
          <Circle cx="68" cy="54" r="12" fill="#FFFFFF" />
          <Circle cx="82" cy="50" r="13" fill="#FFFFFF" />
          <Circle cx="94" cy="55" r="11" fill="#FFFFFF" />
          {/* Eyes */}
          <Circle cx="68" cy="84" r="5.5" fill="#FFFFFF" />
          <Circle cx="92" cy="84" r="5.5" fill="#FFFFFF" />
          <Circle cx="69" cy="84" r="3" fill="#0F172A" />
          <Circle cx="93" cy="84" r="3" fill="#0F172A" />
          <Path d="M72 102 Q80 109 88 102" stroke="#F8FAFC" strokeWidth={3} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-tiger':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Circle cx="42" cy="46" r="16" fill="#EA580C" />
          <Circle cx="118" cy="46" r="16" fill="#EA580C" />
          <Circle cx="42" cy="46" r="8" fill="#FEF3C7" />
          <Circle cx="118" cy="46" r="8" fill="#FEF3C7" />
          <Circle cx="80" cy="84" r="45" fill="#F97316" />
          {/* Black tiger stripes */}
          <Path d="M72 42 L80 56 L88 42 M40 72 L56 76 L42 84 M120 72 L104 76 L118 84 M44 96 L58 94 L48 104 M116 96 L102 94 L112 104" fill="#1E293B" />
          <KawaiiEyes y={78} gap={17} />
          <Ellipse cx="80" cy="100" rx="20" ry="14" fill="#FFFFFF" />
          <Path d="M73 92 L87 92 L80 99 Z" fill="#EC4899" />
          <Path d="M70 105 Q80 112 90 105" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-giraffe':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Ossicones (horns) */}
          <Rect x="62" y="20" width="6" height="24" rx="3" fill="#CA8A04" />
          <Rect x="92" y="20" width="6" height="24" rx="3" fill="#CA8A04" />
          <Circle cx="65" cy="20" r="6" fill="#78350F" />
          <Circle cx="95" cy="20" r="6" fill="#78350F" />
          {/* Ears */}
          <Ellipse cx="36" cy="54" rx="16" ry="9" transform="rotate(-20 36 54)" fill="#FACC15" />
          <Ellipse cx="124" cy="54" rx="16" ry="9" transform="rotate(20 124 54)" fill="#FACC15" />
          {/* Long neck */}
          <Rect x="60" y="96" width="40" height="48" rx="14" fill="#FACC15" />
          <Circle cx="72" cy="118" r="7" fill="#B45309" />
          <Circle cx="89" cy="132" r="6" fill="#B45309" />
          {/* Head */}
          <Ellipse cx="80" cy="74" rx="36" ry="38" fill="#FACC15" />
          <Circle cx="58" cy="54" r="6" fill="#B45309" />
          <Circle cx="102" cy="56" r="5" fill="#B45309" />
          <KawaiiEyes y={68} gap={15} />
          <Ellipse cx="80" cy="94" rx="22" ry="14" fill="#FEF3C7" />
          <Circle cx="73" cy="91" r="3" fill="#78350F" />
          <Circle cx="87" cy="91" r="3" fill="#78350F" />
          <Path d="M72 100 Q80 106 88 100" stroke="#78350F" strokeWidth={2.8} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-zebra':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Spiky mane */}
          <Path d="M68 24 L80 42 L92 24 L98 44 L62 44 Z" fill="#1E293B" />
          <Ellipse cx="44" cy="50" rx="12" ry="20" transform="rotate(-22 44 50)" fill="#FFFFFF" stroke="#1E293B" strokeWidth={3} />
          <Ellipse cx="116" cy="50" rx="12" ry="20" transform="rotate(22 116 50)" fill="#FFFFFF" stroke="#1E293B" strokeWidth={3} />
          <Ellipse cx="80" cy="86" rx="40" ry="46" fill="#FFFFFF" stroke="#334155" strokeWidth={3} />
          {/* Zebra stripes */}
          <Path d="M44 68 L62 72 L42 80 M116 68 L98 72 L118 80 M44 92 L60 94 L46 102 M116 92 L100 94 L114 102" fill="#1E293B" />
          <KawaiiEyes y={74} gap={16} />
          <Ellipse cx="80" cy="108" rx="24" ry="16" fill="#475569" />
          <Circle cx="72" cy="104" r="3.5" fill="#0F172A" />
          <Circle cx="88" cy="104" r="3.5" fill="#0F172A" />
          <Path d="M72 116 Q80 122 88 116" stroke="#F8FAFC" strokeWidth={2.8} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-horse':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M66 24 Q80 16 94 24 L98 48 L62 48 Z" fill="#451A03" />
          <Path d="M42 60 L38 30 L64 46 Z" fill="#92400E" />
          <Path d="M118 60 L122 30 L96 46 Z" fill="#92400E" />
          <Ellipse cx="80" cy="86" rx="40" ry="46" fill="#B45309" />
          <Path d="M74 44 L86 44 L82 76 L78 76 Z" fill="#FEF3C7" />
          <KawaiiEyes y={74} gap={16} />
          <Ellipse cx="80" cy="108" rx="26" ry="18" fill="#FDE68A" />
          <Circle cx="71" cy="104" r="3.5" fill="#78350F" />
          <Circle cx="89" cy="104" r="3.5" fill="#78350F" />
          <Path d="M71 116 Q80 122 89 116" stroke="#78350F" strokeWidth={2.8} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-goat':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M56 44 Q46 20 62 22" stroke="#94A3B8" strokeWidth={8} strokeLinecap="round" fill="none" />
          <Path d="M104 44 Q114 20 98 22" stroke="#94A3B8" strokeWidth={8} strokeLinecap="round" fill="none" />
          <Ellipse cx="34" cy="70" rx="18" ry="9" transform="rotate(-18 34 70)" fill="#E2E8F0" />
          <Ellipse cx="126" cy="70" rx="18" ry="9" transform="rotate(18 126 70)" fill="#E2E8F0" />
          {/* Little goatee */}
          <Path d="M70 122 L80 142 L90 122 Z" fill="#94A3B8" />
          <Ellipse cx="80" cy="84" rx="38" ry="42" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2.5} />
          <KawaiiEyes y={76} gap={15} />
          <Path d="M74 96 L86 96 L80 103 Z" fill="#F472B6" />
          <Path d="M70 109 Q80 116 90 109" stroke="#475569" strokeWidth={3} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-rabbit':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Tall bunny ears */}
          <Ellipse cx="60" cy="44" rx="14" ry="34" transform="rotate(-10 60 44)" fill="#FFFFFF" stroke="#F472B6" strokeWidth={3} />
          <Ellipse cx="100" cy="44" rx="14" ry="34" transform="rotate(10 100 44)" fill="#FFFFFF" stroke="#F472B6" strokeWidth={3} />
          <Ellipse cx="60" cy="46" rx="7" ry="22" transform="rotate(-10 60 46)" fill="#FBCFE8" />
          <Ellipse cx="100" cy="46" rx="7" ry="22" transform="rotate(10 100 46)" fill="#FBCFE8" />
          {/* Cute round bunny head */}
          <Circle cx="80" cy="96" r="40" fill="#FFFFFF" stroke="#F472B6" strokeWidth={3} />
          <KawaiiEyes y={90} gap={15} />
          <Ellipse cx="80" cy="102" rx="6" ry="4.5" fill="#EC4899" />
          <Path d="M72 110 Q76 115 80 109 Q84 115 88 110" stroke="#9D174D" strokeWidth={2.8} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-fox':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M36 74 L42 26 L74 52 Z" fill="#EA580C" />
          <Path d="M124 74 L118 26 L86 52 Z" fill="#EA580C" />
          <Path d="M44 64 L47 38 L66 54 Z" fill="#1E293B" />
          <Path d="M116 64 L113 38 L94 54 Z" fill="#1E293B" />
          <Path d="M32 82 C32 54, 128 54, 128 82 C128 110, 96 132, 80 132 C64 132, 32 110, 32 82 Z" fill="#EA580C" />
          {/* White cheeks */}
          <Path d="M34 90 Q58 96 80 132 Q50 124 34 90 Z" fill="#FFFFFF" />
          <Path d="M126 90 Q102 96 80 132 Q110 124 126 90 Z" fill="#FFFFFF" />
          <KawaiiEyes y={84} gap={18} />
          <Circle cx="80" cy="116" r="7" fill="#1E293B" />
        </Svg>
      );

    case 'animal-deer':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Antlers */}
          <Path d="M62 46 L52 20 M56 32 L42 26 M98 46 L108 20 M104 32 L118 26" stroke="#78350F" strokeWidth={5} strokeLinecap="round" fill="none" />
          <Ellipse cx="36" cy="64" rx="16" ry="9" transform="rotate(-20 36 64)" fill="#D97706" />
          <Ellipse cx="124" cy="64" rx="16" ry="9" transform="rotate(20 124 64)" fill="#D97706" />
          <Ellipse cx="80" cy="88" rx="38" ry="42" fill="#D97706" />
          <Circle cx="66" cy="58" r="4" fill="#FEF3C7" />
          <Circle cx="80" cy="54" r="4" fill="#FEF3C7" />
          <Circle cx="94" cy="58" r="4" fill="#FEF3C7" />
          <KawaiiEyes y={82} gap={16} />
          <Ellipse cx="80" cy="108" rx="18" ry="13" fill="#FEF3C7" />
          <Ellipse cx="80" cy="102" rx="7" ry="5" fill="#1E293B" />
          <Path d="M72 112 Q80 118 88 112" stroke="#78350F" strokeWidth={2.8} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-panda':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Circle cx="42" cy="46" r="18" fill="#1E293B" />
          <Circle cx="118" cy="46" r="18" fill="#1E293B" />
          <Circle cx="80" cy="86" r="46" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2.5} />
          {/* Black eye patches */}
          <Ellipse cx="60" cy="80" rx="14" ry="18" transform="rotate(18 60 80)" fill="#1E293B" />
          <Ellipse cx="100" cy="80" rx="14" ry="18" transform="rotate(-18 100 80)" fill="#1E293B" />
          <Circle cx="62" cy="78" r="5" fill="#FFFFFF" />
          <Circle cx="98" cy="78" r="5" fill="#FFFFFF" />
          <Circle cx="63" cy="78" r="2.5" fill="#0F172A" />
          <Circle cx="97" cy="78" r="2.5" fill="#0F172A" />
          <Ellipse cx="80" cy="96" rx="8" ry="5.5" fill="#1E293B" />
          <Path d="M70 107 Q80 115 90 107" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-kangaroo':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Ellipse cx="58" cy="40" rx="11" ry="26" transform="rotate(-14 58 40)" fill="#D97706" />
          <Ellipse cx="102" cy="40" rx="11" ry="26" transform="rotate(14 102 40)" fill="#D97706" />
          <Ellipse cx="58" cy="42" rx="5" ry="16" transform="rotate(-14 58 42)" fill="#FDE68A" />
          <Ellipse cx="102" cy="42" rx="5" ry="16" transform="rotate(14 102 42)" fill="#FDE68A" />
          <Ellipse cx="80" cy="88" rx="38" ry="42" fill="#D97706" />
          <KawaiiEyes y={80} gap={15} />
          <Ellipse cx="80" cy="108" rx="22" ry="15" fill="#FEF3C7" />
          <Ellipse cx="80" cy="100" rx="7" ry="5" fill="#451A03" />
          <Path d="M70 112 Q80 119 90 112" stroke="#78350F" strokeWidth={3} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-crocodile':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Raised eyes */}
          <Circle cx="58" cy="54" r="16" fill="#16A34A" />
          <Circle cx="102" cy="54" r="16" fill="#16A34A" />
          <Circle cx="58" cy="54" r="9" fill="#FFFFFF" />
          <Circle cx="102" cy="54" r="9" fill="#FFFFFF" />
          <Circle cx="58" cy="54" r="4.5" fill="#0F172A" />
          <Circle cx="102" cy="54" r="4.5" fill="#0F172A" />
          {/* Wide croc snout */}
          <Rect x="22" y="64" width="116" height="58" rx="28" fill="#22C55E" />
          <Circle cx="54" cy="78" r="4" fill="#14532D" />
          <Circle cx="106" cy="78" r="4" fill="#14532D" />
          {/* Cute toothy smile */}
          <Path d="M36 96 Q80 114 124 96" stroke="#14532D" strokeWidth={4} fill="none" />
          <Path d="M52 100 L58 112 L64 102 M96 102 L102 112 L108 100" fill="#FFFFFF" />
        </Svg>
      );

    case 'animal-hippo':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Circle cx="46" cy="46" r="12" fill="#8B5CF6" />
          <Circle cx="114" cy="46" r="12" fill="#8B5CF6" />
          <Circle cx="80" cy="76" r="38" fill="#A78BFA" />
          <KawaiiEyes y={68} gap={16} />
          {/* Big round hippo snout */}
          <Rect x="26" y="84" width="108" height="50" rx="24" fill="#C4B5FD" stroke="#8B5CF6" strokeWidth={2.5} />
          <Ellipse cx="58" cy="100" rx="6" ry="8" fill="#5B21B6" />
          <Ellipse cx="102" cy="100" rx="6" ry="8" fill="#5B21B6" />
          <Rect x="56" y="124" width="10" height="10" rx="2" fill="#FFFFFF" />
          <Rect x="94" y="124" width="10" height="10" rx="2" fill="#FFFFFF" />
        </Svg>
      );

    case 'animal-turtle':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Flippers */}
          <Ellipse cx="34" cy="112" rx="18" ry="10" fill="#22C55E" />
          <Ellipse cx="122" cy="112" rx="18" ry="10" fill="#22C55E" />
          {/* Shell */}
          <Path d="M24 108 C24 54, 124 54, 124 108 Z" fill="#0D9488" stroke="#115E59" strokeWidth={3} />
          <Path d="M52 72 L74 64 L96 72 L96 96 L52 96 Z" fill="#14B8A6" />
          {/* Cute head peeking out */}
          <Circle cx="128" cy="86" r="20" fill="#22C55E" />
          <Circle cx="133" cy="82" r="4" fill="#0F172A" />
          <Path d="M126 94 Q134 99 140 93" stroke="#14532D" strokeWidth={2.5} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'animal-dolphin':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Jumping curved dolphin */}
          <Path d="M74 44 L94 26 L94 52 Z" fill="#0284C7" />
          <Path d="M24 106 C28 52, 92 38, 128 74 L144 82 C136 92, 122 92, 114 90 C92 84, 62 94, 46 118 L24 128 L32 106 Z" fill="#38BDF8" />
          <Path d="M54 96 C74 84, 100 84, 118 90 C98 100, 74 102, 54 96 Z" fill="#E0F2FE" />
          <Circle cx="112" cy="74" r="4.5" fill="#0F172A" />
          <Circle cx="113.5" cy="72.5" r="1.5" fill="#FFFFFF" />
          <Path d="M16 134 Q44 124 72 134 T128 134" stroke="#0EA5E9" strokeWidth={5} strokeLinecap="round" fill="none" />
        </Svg>
      );

    default:
      // Bear
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Circle cx="42" cy="46" r="18" fill="#78350F" />
          <Circle cx="118" cy="46" r="18" fill="#78350F" />
          <Circle cx="42" cy="46" r="10" fill="#D97706" />
          <Circle cx="118" cy="46" r="10" fill="#D97706" />
          <Circle cx="80" cy="86" r="45" fill="#92400E" />
          <KawaiiEyes y={76} gap={17} />
          <Ellipse cx="80" cy="100" rx="22" ry="16" fill="#FDE68A" />
          <Ellipse cx="80" cy="93" rx="8" ry="6" fill="#1E293B" />
          <Path d="M70 105 Q80 112 90 105" stroke="#451A03" strokeWidth={3} strokeLinecap="round" fill="none" />
        </Svg>
      );
  }
};
