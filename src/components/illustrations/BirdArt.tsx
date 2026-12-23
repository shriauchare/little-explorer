import React from 'react';
import Svg, { Circle, Ellipse, Path, G, Rect } from 'react-native-svg';
import { LearningItem } from '../../data/types';

interface Props {
  item: LearningItem;
  size: number;
}

export const BirdArt: React.FC<Props> = ({ item, size }) => {
  switch (item.id) {
    case 'bird-parrot':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Colorful crest */}
          <Path d="M72 34 Q80 14 90 32" fill="#EF4444" />
          <Path d="M84 36 Q96 18 102 38" fill="#F59E0B" />
          {/* Body */}
          <Ellipse cx="80" cy="92" rx="38" ry="46" fill="#22C55E" />
          {/* Wing */}
          <Ellipse cx="54" cy="102" rx="18" ry="28" transform="rotate(15 54 102)" fill="#3B82F6" />
          <Ellipse cx="106" cy="102" rx="18" ry="28" transform="rotate(-15 106 102)" fill="#EF4444" />
          {/* White eye patches */}
          <Circle cx="66" cy="68" r="11" fill="#FFFFFF" />
          <Circle cx="94" cy="68" r="11" fill="#FFFFFF" />
          <Circle cx="67" cy="68" r="5.5" fill="#1E293B" />
          <Circle cx="93" cy="68" r="5.5" fill="#1E293B" />
          {/* Curved yellow beak */}
          <Path d="M72 78 Q80 72 88 78 Q84 96 80 98 Q74 92 72 78 Z" fill="#FBBF24" />
        </Svg>
      );

    case 'bird-owl':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Ear tufts */}
          <Path d="M44 54 L36 28 L66 44 Z" fill="#92400E" />
          <Path d="M116 54 L124 28 L94 44 Z" fill="#92400E" />
          {/* Round body */}
          <Ellipse cx="80" cy="88" rx="44" ry="48" fill="#B45309" />
          <Ellipse cx="80" cy="106" rx="28" ry="26" fill="#FEF3C7" />
          {/* Big wise eyes */}
          <Circle cx="61" cy="70" r="19" fill="#FFFFFF" stroke="#78350F" strokeWidth={2.5} />
          <Circle cx="99" cy="70" r="19" fill="#FFFFFF" stroke="#78350F" strokeWidth={2.5} />
          <Circle cx="62" cy="70" r="9" fill="#1E293B" />
          <Circle cx="98" cy="70" r="9" fill="#1E293B" />
          <Circle cx="65" cy="67" r="3" fill="#FFFFFF" />
          <Circle cx="101" cy="67" r="3" fill="#FFFFFF" />
          {/* Beak */}
          <Path d="M74 82 L86 82 L80 94 Z" fill="#F59E0B" />
        </Svg>
      );

    case 'bird-peacock':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Fanned tail feathers */}
          {[-54, -27, 0, 27, 54].map((angle) => (
            <G key={angle} transform={`rotate(${angle} 80 104)`}>
              <Ellipse cx="80" cy="48" rx="14" ry="38" fill="#10B981" />
              <Circle cx="80" cy="34" r="9" fill="#2563EB" />
              <Circle cx="80" cy="34" r="4.5" fill="#FBBF24" />
            </G>
          ))}
          {/* Blue body & head */}
          <Ellipse cx="80" cy="108" rx="26" ry="28" fill="#0284C7" />
          <Circle cx="80" cy="76" r="20" fill="#0284C7" />
          <Circle cx="72" cy="73" r="4.5" fill="#FFFFFF" />
          <Circle cx="88" cy="73" r="4.5" fill="#FFFFFF" />
          <Circle cx="72" cy="73" r="2.3" fill="#0F172A" />
          <Circle cx="88" cy="73" r="2.3" fill="#0F172A" />
          <Path d="M75 82 L85 82 L80 90 Z" fill="#F59E0B" />
        </Svg>
      );

    case 'bird-duck':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Cute rubber-duck style body */}
          <Ellipse cx="82" cy="112" rx="44" ry="28" fill="#FACC15" />
          <Circle cx="76" cy="66" r="30" fill="#FACC15" />
          {/* Little top tuft */}
          <Path d="M70 38 Q76 24 84 38" fill="#FACC15" />
          {/* Eyes */}
          <Circle cx="65" cy="62" r="5.5" fill="#1E293B" />
          <Circle cx="87" cy="62" r="5.5" fill="#1E293B" />
          <Circle cx="67" cy="60" r="2" fill="#FFFFFF" />
          <Circle cx="89" cy="60" r="2" fill="#FFFFFF" />
          {/* Orange bill */}
          <Ellipse cx="76" cy="78" rx="16" ry="8" fill="#F97316" />
          {/* Wing */}
          <Path d="M58 108 Q82 96 106 112 Q82 126 58 108 Z" fill="#EAB308" />
        </Svg>
      );

    case 'bird-penguin':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Flippers */}
          <Ellipse cx="34" cy="96" rx="14" ry="28" transform="rotate(20 34 96)" fill="#1E293B" />
          <Ellipse cx="126" cy="96" rx="14" ry="28" transform="rotate(-20 126 96)" fill="#1E293B" />
          {/* Feet */}
          <Ellipse cx="62" cy="138" rx="14" ry="7" fill="#F97316" />
          <Ellipse cx="98" cy="138" rx="14" ry="7" fill="#F97316" />
          {/* Body */}
          <Ellipse cx="80" cy="88" rx="42" ry="50" fill="#1E293B" />
          <Ellipse cx="80" cy="98" rx="30" ry="36" fill="#FFFFFF" />
          {/* Eyes */}
          <Circle cx="64" cy="66" r="6" fill="#FFFFFF" />
          <Circle cx="96" cy="66" r="6" fill="#FFFFFF" />
          <Circle cx="65" cy="66" r="3.5" fill="#0F172A" />
          <Circle cx="95" cy="66" r="3.5" fill="#0F172A" />
          {/* Beak */}
          <Path d="M72 76 L88 76 L80 86 Z" fill="#F97316" />
        </Svg>
      );

    case 'bird-flamingo':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Long leg */}
          <Path d="M82 110 L82 146 M82 124 L100 130 L88 136" stroke="#EC4899" strokeWidth={5} strokeLinecap="round" fill="none" />
          {/* Body */}
          <Ellipse cx="84" cy="98" rx="34" ry="22" fill="#F472B6" />
          {/* S-curved neck */}
          <Path d="M62 94 C44 74, 58 34, 82 36" stroke="#F472B6" strokeWidth={13} strokeLinecap="round" fill="none" />
          {/* Head */}
          <Circle cx="84" cy="40" r="15" fill="#F472B6" />
          <Circle cx="86" cy="38" r="3.8" fill="#1E293B" />
          {/* Beak */}
          <Path d="M97 38 Q112 40 108 52 Q98 48 95 44 Z" fill="#1E293B" />
        </Svg>
      );

    case 'bird-crow':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Ellipse cx="80" cy="94" rx="40" ry="42" fill="#334155" />
          <Ellipse cx="48" cy="100" rx="16" ry="26" transform="rotate(14 48 100)" fill="#1E293B" />
          <Ellipse cx="112" cy="100" rx="16" ry="26" transform="rotate(-14 112 100)" fill="#1E293B" />
          <Circle cx="65" cy="74" r="9" fill="#FFFFFF" />
          <Circle cx="95" cy="74" r="9" fill="#FFFFFF" />
          <Circle cx="66" cy="74" r="4.5" fill="#0F172A" />
          <Circle cx="94" cy="74" r="4.5" fill="#0F172A" />
          <Path d="M72 86 L88 86 L80 99 Z" fill="#F59E0B" />
        </Svg>
      );

    case 'bird-sparrow':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Ellipse cx="80" cy="96" rx="40" ry="36" fill="#B45309" />
          <Ellipse cx="80" cy="108" rx="26" ry="22" fill="#FEF3C7" />
          <Circle cx="80" cy="64" r="26" fill="#92400E" />
          <Circle cx="68" cy="60" r="5" fill="#FFFFFF" />
          <Circle cx="92" cy="60" r="5" fill="#FFFFFF" />
          <Circle cx="69" cy="60" r="2.8" fill="#0F172A" />
          <Circle cx="91" cy="60" r="2.8" fill="#0F172A" />
          <Path d="M74 68 L86 68 L80 78 Z" fill="#F59E0B" />
        </Svg>
      );

    case 'bird-pigeon':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Ellipse cx="82" cy="100" rx="42" ry="34" fill="#94A3B8" />
          <Circle cx="76" cy="62" r="24" fill="#64748B" />
          <Path d="M58 76 Q76 88 94 76" stroke="#10B981" strokeWidth={6} strokeLinecap="round" fill="none" />
          <Circle cx="67" cy="58" r="5" fill="#FFFFFF" />
          <Circle cx="85" cy="58" r="5" fill="#FFFFFF" />
          <Circle cx="68" cy="58" r="2.8" fill="#0F172A" />
          <Circle cx="84" cy="58" r="2.8" fill="#0F172A" />
          <Path d="M71 66 L81 66 L76 74 Z" fill="#F59E0B" />
        </Svg>
      );

    case 'bird-hen':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Red comb */}
          <Circle cx="70" cy="34" r="9" fill="#EF4444" />
          <Circle cx="82" cy="30" r="10" fill="#EF4444" />
          <Circle cx="94" cy="36" r="8" fill="#EF4444" />
          <Ellipse cx="80" cy="96" rx="44" ry="38" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={3} />
          <Circle cx="80" cy="64" r="26" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={2} />
          <Circle cx="69" cy="60" r="4.8" fill="#1E293B" />
          <Circle cx="91" cy="60" r="4.8" fill="#1E293B" />
          <Path d="M74 68 L86 68 L80 78 Z" fill="#F59E0B" />
          <Ellipse cx="80" cy="82" rx="6" ry="8" fill="#EF4444" />
        </Svg>
      );

    case 'bird-rooster':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Big bright tail feathers */}
          <Path d="M24 88 Q20 42 54 64 Q44 94 24 88 Z" fill="#10B981" />
          <Path d="M30 98 Q18 64 56 80 Z" fill="#3B82F6" />
          {/* Tall red comb */}
          <Circle cx="76" cy="28" r="11" fill="#DC2626" />
          <Circle cx="90" cy="26" r="11" fill="#DC2626" />
          <Circle cx="102" cy="34" r="9" fill="#DC2626" />
          <Ellipse cx="84" cy="98" rx="40" ry="34" fill="#EA580C" />
          <Circle cx="88" cy="62" r="24" fill="#F97316" />
          <Circle cx="94" cy="58" r="4.5" fill="#1E293B" />
          <Path d="M108 60 L124 66 L108 72 Z" fill="#FACC15" />
          <Ellipse cx="104" cy="76" rx="6" ry="9" fill="#DC2626" />
        </Svg>
      );

    case 'bird-swan':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Ellipse cx="86" cy="108" rx="44" ry="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={3} />
          <Path d="M58 102 C44 76, 52 34, 78 36" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" fill="none" />
          <Path d="M58 102 C44 76, 52 34, 78 36" stroke="#E2E8F0" strokeWidth={2} strokeLinecap="round" fill="none" />
          <Circle cx="80" cy="40" r="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2} />
          <Circle cx="83" cy="38" r="3.5" fill="#1E293B" />
          <Path d="M92 38 L108 44 L92 48 Z" fill="#F97316" />
          <Path d="M18 134 Q46 124 74 134 T138 134" stroke="#38BDF8" strokeWidth={5} strokeLinecap="round" fill="none" />
        </Svg>
      );

    case 'bird-woodpecker':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Tree trunk */}
          <Rect x="116" y="20" width="26" height="124" rx="8" fill="#92400E" />
          {/* Red crest */}
          <Path d="M52 36 Q74 16 92 42 Z" fill="#EF4444" />
          <Ellipse cx="68" cy="96" rx="30" ry="38" fill="#1E293B" />
          <Ellipse cx="78" cy="98" rx="16" ry="26" fill="#FFFFFF" />
          <Circle cx="76" cy="58" r="22" fill="#FFFFFF" stroke="#1E293B" strokeWidth={3} />
          <Circle cx="82" cy="54" r="4.5" fill="#1E293B" />
          {/* Long sharp tapping beak */}
          <Path d="M96 54 L122 60 L96 66 Z" fill="#F59E0B" />
        </Svg>
      );

    case 'bird-kingfisher':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Ellipse cx="76" cy="98" rx="36" ry="36" fill="#F97316" />
          <Path d="M44 96 C44 64, 72 60, 88 94 C74 114, 52 114, 44 96 Z" fill="#0EA5E9" />
          <Circle cx="80" cy="60" r="24" fill="#0284C7" />
          <Circle cx="86" cy="56" r="4.5" fill="#FFFFFF" />
          <Circle cx="87" cy="56" r="2.5" fill="#0F172A" />
          <Path d="M100 56 L132 64 L100 70 Z" fill="#1E293B" />
        </Svg>
      );

    case 'bird-ostrich':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M74 114 L74 146 M94 114 L94 146" stroke="#FDBA74" strokeWidth={5} strokeLinecap="round" />
          <Ellipse cx="84" cy="100" rx="38" ry="26" fill="#1E293B" />
          <Path d="M62 84 L62 42" stroke="#FDBA74" strokeWidth={12} strokeLinecap="round" />
          <Circle cx="64" cy="36" r="15" fill="#FDBA74" />
          <Circle cx="68" cy="34" r="4" fill="#0F172A" />
          <Path d="M78 34 L94 38 L78 44 Z" fill="#F97316" />
        </Svg>
      );

    case 'bird-robin':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Ellipse cx="80" cy="94" rx="40" ry="38" fill="#78350F" />
          {/* Bright red robin breast */}
          <Ellipse cx="80" cy="102" rx="28" ry="26" fill="#EF4444" />
          <Circle cx="80" cy="62" r="26" fill="#78350F" />
          <Circle cx="68" cy="58" r="5" fill="#FFFFFF" />
          <Circle cx="92" cy="58" r="5" fill="#FFFFFF" />
          <Circle cx="69" cy="58" r="2.8" fill="#0F172A" />
          <Circle cx="91" cy="58" r="2.8" fill="#0F172A" />
          <Path d="M74 66 L86 66 L80 76 Z" fill="#F59E0B" />
        </Svg>
      );

    case 'bird-stork':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M74 112 L74 146 M92 112 L92 146" stroke="#EF4444" strokeWidth={4.5} strokeLinecap="round" />
          <Ellipse cx="82" cy="96" rx="38" ry="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2.5} />
          <Path d="M46 98 Q62 86 78 104 Q60 112 46 98 Z" fill="#1E293B" />
          <Path d="M98 84 L98 44" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
          <Circle cx="98" cy="40" r="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2} />
          <Circle cx="102" cy="38" r="3.5" fill="#0F172A" />
          <Path d="M110 36 L144 42 L110 46 Z" fill="#EF4444" />
        </Svg>
      );

    default:
      // Eagle
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Spread wings */}
          <Path d="M18 84 Q42 54 68 82 L54 116 Q32 110 18 84 Z" fill="#78350F" />
          <Path d="M142 84 Q118 54 92 82 L106 116 Q128 110 142 84 Z" fill="#78350F" />
          {/* Brown body */}
          <Ellipse cx="80" cy="104" rx="30" ry="34" fill="#92400E" />
          {/* White eagle head */}
          <Circle cx="80" cy="64" r="28" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={2} />
          <Circle cx="69" cy="60" r="5" fill="#1E293B" />
          <Circle cx="91" cy="60" r="5" fill="#1E293B" />
          <Path d="M72 70 Q80 65 88 70 Q83 84 80 86 Q76 82 72 70 Z" fill="#F59E0B" />
        </Svg>
      );
  }
};
