import React from 'react';
import Svg, { Circle, Ellipse, Path, Rect, Line, G, Text as SvgText } from 'react-native-svg';
import { LearningItem } from '../../data/types';

interface Props {
  item: LearningItem;
  size: number;
}

const Wheel = ({ cx, cy, r = 16, rim = '#CBD5E1' }: { cx: number; cy: number; r?: number; rim?: string }) => (
  <G>
    <Circle cx={cx} cy={cy} r={r} fill="#1E293B" />
    <Circle cx={cx} cy={cy} r={r * 0.48} fill={rim} />
  </G>
);

const Waves = () => (
  <Path
    d="M14 132 Q32 122 50 132 T86 132 T122 132 T148 132"
    stroke="#38BDF8"
    strokeWidth={6}
    strokeLinecap="round"
    fill="none"
  />
);

export const VehicleArt: React.FC<Props> = ({ item, size }) => {
  switch (item.id) {
    // 1. ROAD VEHICLES (12)
    case 'vehicle-car':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M44 76 L58 48 L104 48 L118 76 Z" fill="#EF4444" />
          <Path d="M52 74 L62 54 L78 54 L78 74 Z" fill="#BAE6FD" />
          <Path d="M84 74 L84 54 L100 54 L110 74 Z" fill="#BAE6FD" />
          <Rect x="20" y="74" width="120" height="38" rx="16" fill="#EF4444" />
          <Circle cx="132" cy="92" r="7" fill="#FEF08A" />
          <Wheel cx={48} cy={114} r={17} />
          <Wheel cx={112} cy={114} r={17} />
        </Svg>
      );

    case 'vehicle-bus':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="16" y="46" width="128" height="68" rx="14" fill="#3B82F6" stroke="#1D4ED8" strokeWidth={2.5} />
          <Rect x="16" y="88" width="128" height="8" fill="#FFFFFF" />
          <Rect x="26" y="56" width="22" height="24" rx="5" fill="#BAE6FD" />
          <Rect x="54" y="56" width="22" height="24" rx="5" fill="#BAE6FD" />
          <Rect x="82" y="56" width="22" height="24" rx="5" fill="#BAE6FD" />
          <Rect x="110" y="56" width="24" height="24" rx="5" fill="#BAE6FD" />
          <Wheel cx={46} cy={116} />
          <Wheel cx={114} cy={116} />
        </Svg>
      );

    case 'vehicle-school-bus':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="16" y="46" width="112" height="68" rx="12" fill="#FACC15" stroke="#CA8A04" strokeWidth={2.5} />
          <Rect x="120" y="74" width="24" height="40" rx="8" fill="#FACC15" stroke="#CA8A04" strokeWidth={2.5} />
          <Rect x="16" y="88" width="112" height="8" fill="#1E293B" />
          <Rect x="26" y="56" width="20" height="22" rx="4" fill="#BAE6FD" />
          <Rect x="52" y="56" width="20" height="22" rx="4" fill="#BAE6FD" />
          <Rect x="78" y="56" width="20" height="22" rx="4" fill="#BAE6FD" />
          <Rect x="104" y="56" width="18" height="22" rx="4" fill="#BAE6FD" />
          <Circle cx="138" cy="96" r="5" fill="#FEF08A" />
          <Wheel cx={46} cy={116} />
          <Wheel cx={114} cy={116} />
        </Svg>
      );

    case 'vehicle-truck':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="16" y="44" width="84" height="68" rx="8" fill="#22C55E" stroke="#15803D" strokeWidth={2.5} />
          <Rect x="102" y="64" width="42" height="48" rx="10" fill="#16A34A" />
          <Rect x="110" y="72" width="26" height="20" rx="5" fill="#BAE6FD" />
          <Rect x="14" y="106" width="132" height="10" rx="5" fill="#334155" />
          <Wheel cx={42} cy={118} />
          <Wheel cx={78} cy={118} />
          <Wheel cx={124} cy={118} />
        </Svg>
      );

    case 'vehicle-bicycle':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Circle cx="42" cy="106" r="26" fill="none" stroke="#1E293B" strokeWidth={7} />
          <Circle cx="118" cy="106" r="26" fill="none" stroke="#1E293B" strokeWidth={7} />
          <Path d="M42 106 L74 106 L102 68 L62 68 Z M74 106 L62 56 M118 106 L98 54 L112 50" stroke="#10B981" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Line x1="50" y1="56" x2="72" y2="56" stroke="#1E293B" strokeWidth={7} strokeLinecap="round" />
        </Svg>
      );

    case 'vehicle-motorcycle':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Wheel cx={40} cy={110} r={22} />
          <Wheel cx={120} cy={110} r={22} />
          <Path d="M36 96 L70 72 L106 72 L122 108 L66 108 Z" fill="#DC2626" />
          <Path d="M52 72 Q70 64 84 74" stroke="#1E293B" strokeWidth={9} strokeLinecap="round" fill="none" />
          <Path d="M98 72 L108 54 L120 56" stroke="#334155" strokeWidth={6} strokeLinecap="round" fill="none" />
          <Circle cx="122" cy="70" r="8" fill="#FEF08A" />
        </Svg>
      );

    case 'vehicle-scooter':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Wheel cx={44} cy={116} r={16} />
          <Wheel cx={116} cy={116} r={16} />
          <Path d="M32 94 C32 76, 66 76, 68 94 L72 110 L108 110 L106 60 L118 60 L122 114 L32 114 Z" fill="#EC4899" />
          <Rect x="38" y="74" width="32" height="10" rx="5" fill="#1E293B" />
          <Circle cx="122" cy="66" r="7" fill="#FEF08A" />
        </Svg>
      );

    case 'vehicle-auto-rickshaw':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Classic yellow-and-black Indian auto rickshaw */}
          <Path d="M32 54 Q80 34 118 54 L124 80 L28 80 Z" fill="#1E293B" />
          <Rect x="28" y="78" width="98" height="36" rx="10" fill="#FACC15" stroke="#CA8A04" strokeWidth={2.5} />
          <Rect x="84" y="54" width="32" height="24" rx="5" fill="#BAE6FD" />
          <Rect x="38" y="58" width="38" height="20" rx="4" fill="#FEF3C7" />
          <Circle cx="126" cy="96" r="6" fill="#FEF08A" />
          <Wheel cx={48} cy={118} r={14} />
          <Wheel cx={114} cy={118} r={14} />
        </Svg>
      );

    case 'vehicle-taxi':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="68" y="38" width="24" height="12" rx="4" fill="#1E293B" />
          <Path d="M44 76 L58 48 L104 48 L118 76 Z" fill="#FACC15" />
          <Path d="M52 74 L62 54 L78 54 L78 74 Z" fill="#BAE6FD" />
          <Path d="M84 74 L84 54 L100 54 L110 74 Z" fill="#BAE6FD" />
          <Rect x="20" y="74" width="120" height="38" rx="16" fill="#FACC15" stroke="#CA8A04" strokeWidth={2} />
          {/* Checkered taxi stripe */}
          <Rect x="44" y="90" width="12" height="8" fill="#1E293B" />
          <Rect x="68" y="90" width="12" height="8" fill="#1E293B" />
          <Rect x="92" y="90" width="12" height="8" fill="#1E293B" />
          <Wheel cx={48} cy={114} r={17} />
          <Wheel cx={112} cy={114} r={17} />
        </Svg>
      );

    case 'vehicle-tractor':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="116" y="42" width="8" height="34" rx="4" fill="#334155" />
          <Rect x="40" y="44" width="44" height="40" rx="6" fill="#16A34A" />
          <Rect x="48" y="52" width="28" height="24" rx="4" fill="#BAE6FD" />
          <Rect x="80" y="70" width="54" height="36" rx="8" fill="#15803D" />
          <Wheel cx={52} cy={110} r={26} rim="#FACC15" />
          <Wheel cx={120} cy={120} r={16} rim="#FACC15" />
        </Svg>
      );

    case 'vehicle-van':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M22 54 C22 46, 30 44, 40 44 L110 44 C122 44, 134 62, 138 76 L138 112 L22 112 Z" fill="#6366F1" />
          <Rect x="32" y="56" width="32" height="24" rx="5" fill="#BAE6FD" />
          <Rect x="70" y="56" width="28" height="24" rx="5" fill="#BAE6FD" />
          <Path d="M104 56 L120 56 L130 80 L104 80 Z" fill="#BAE6FD" />
          <Wheel cx={48} cy={114} />
          <Wheel cx={114} cy={114} />
        </Svg>
      );

    case 'vehicle-jeep':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Spare tire on back */}
          <Rect x="14" y="72" width="12" height="30" rx="5" fill="#1E293B" />
          <Rect x="26" y="72" width="112" height="40" rx="8" fill="#047857" />
          <Rect x="44" y="48" width="60" height="26" rx="4" fill="#047857" />
          <Rect x="52" y="54" width="22" height="18" rx="3" fill="#BAE6FD" />
          <Rect x="78" y="54" width="20" height="18" rx="3" fill="#BAE6FD" />
          <Wheel cx={50} cy={114} r={19} />
          <Wheel cx={114} cy={114} r={19} />
        </Svg>
      );

    // 2. EMERGENCY VEHICLES (6)
    case 'vehicle-ambulance':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="84" y="38" width="16" height="10" rx="5" fill="#EF4444" />
          <Rect x="20" y="48" width="120" height="64" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={3} />
          <Rect x="98" y="56" width="34" height="24" rx="5" fill="#BAE6FD" />
          <Rect x="20" y="90" width="120" height="8" fill="#EF4444" />
          {/* Red cross */}
          <Rect x="52" y="56" width="10" height="28" rx="2" fill="#EF4444" />
          <Rect x="43" y="65" width="28" height="10" rx="2" fill="#EF4444" />
          <Wheel cx={46} cy={114} />
          <Wheel cx={114} cy={114} />
        </Svg>
      );

    case 'vehicle-firetruck':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="108" y="38" width="14" height="12" rx="6" fill="#38BDF8" />
          <Rect x="24" y="42" width="76" height="10" rx="4" fill="#CBD5E1" stroke="#64748B" strokeWidth={2} />
          <Rect x="20" y="56" width="122" height="58" rx="12" fill="#DC2626" />
          <Rect x="102" y="64" width="32" height="24" rx="6" fill="#BAE6FD" />
          <Rect x="20" y="92" width="122" height="8" fill="#FFFFFF" />
          <Wheel cx={46} cy={116} />
          <Wheel cx={114} cy={116} />
        </Svg>
      );

    case 'vehicle-police-car':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="70" y="36" width="12" height="12" rx="4" fill="#EF4444" />
          <Rect x="82" y="36" width="12" height="12" rx="4" fill="#3B82F6" />
          <Path d="M44 76 L58 48 L104 48 L118 76 Z" fill="#1E293B" />
          <Path d="M52 74 L62 54 L100 54 L110 74 Z" fill="#BAE6FD" />
          <Rect x="20" y="74" width="120" height="38" rx="14" fill="#1D4ED8" />
          <Rect x="54" y="76" width="52" height="34" fill="#FFFFFF" />
          <SvgText x="80" y="99" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1D4ED8">
            POLICE
          </SvgText>
          <Wheel cx={48} cy={114} r={17} />
          <Wheel cx={112} cy={114} r={17} />
        </Svg>
      );

    case 'vehicle-police-bike':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Wheel cx={40} cy={110} r={22} />
          <Wheel cx={120} cy={110} r={22} />
          <Path d="M36 96 L70 72 L106 72 L122 108 L66 108 Z" fill="#2563EB" />
          <Rect x="34" y="64" width="12" height="10" rx="4" fill="#EF4444" />
          <Path d="M98 72 L108 50 L122 54" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" fill="none" />
          <Circle cx="122" cy="68" r="8" fill="#38BDF8" />
        </Svg>
      );

    case 'vehicle-rescue-van':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="72" y="36" width="20" height="10" rx="5" fill="#FACC15" />
          <Rect x="20" y="46" width="120" height="66" rx="14" fill="#EA580C" />
          <Rect x="96" y="56" width="34" height="24" rx="5" fill="#BAE6FD" />
          <Rect x="20" y="88" width="120" height="10" fill="#FDE047" />
          <Circle cx="58" cy="68" r="13" fill="#FFFFFF" />
          <SvgText x="58" y="74" textAnchor="middle" fontSize="16" fontWeight="900" fill="#EA580C">
            +
          </SvgText>
          <Wheel cx={46} cy={114} />
          <Wheel cx={114} cy={114} />
        </Svg>
      );

    case 'vehicle-tow-truck':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Tow crane hook */}
          <Path d="M74 96 L34 46 L26 68" stroke="#475569" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Circle cx="26" cy="72" r="6" fill="#EF4444" />
          {/* Flatbed & Cab */}
          <Rect x="22" y="92" width="118" height="22" rx="6" fill="#D97706" />
          <Rect x="92" y="56" width="46" height="44" rx="10" fill="#F59E0B" />
          <Rect x="104" y="64" width="26" height="20" rx="4" fill="#BAE6FD" />
          <Wheel cx={46} cy={116} />
          <Wheel cx={116} cy={116} />
        </Svg>
      );

    // 3. CONSTRUCTION VEHICLES (6)
    case 'vehicle-excavator':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Boom arm & digger bucket */}
          <Path d="M84 82 L116 38 L138 78" stroke="#CA8A04" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Path d="M126 78 L148 86 L138 106 L122 96 Z" fill="#334155" />
          {/* Cab */}
          <Rect x="34" y="54" width="52" height="46" rx="8" fill="#FACC15" stroke="#CA8A04" strokeWidth={2.5} />
          <Rect x="44" y="62" width="32" height="24" rx="4" fill="#BAE6FD" />
          {/* Tracks */}
          <Rect x="24" y="102" width="84" height="24" rx="12" fill="#1E293B" />
          <Circle cx="40" cy="114" r="6" fill="#FACC15" />
          <Circle cx="66" cy="114" r="6" fill="#FACC15" />
          <Circle cx="92" cy="114" r="6" fill="#FACC15" />
        </Svg>
      );

    case 'vehicle-bulldozer':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Front blade */}
          <Path d="M122 68 Q144 92 126 122 L116 120 L116 74 Z" fill="#475569" />
          <Line x1="94" y1="104" x2="122" y2="104" stroke="#64748B" strokeWidth={8} />
          {/* Cab */}
          <Rect x="36" y="48" width="54" height="52" rx="8" fill="#F59E0B" />
          <Rect x="46" y="56" width="34" height="24" rx="4" fill="#BAE6FD" />
          {/* Tracks */}
          <Rect x="24" y="102" width="84" height="24" rx="12" fill="#1E293B" />
          <Circle cx="40" cy="114" r="6" fill="#F59E0B" />
          <Circle cx="66" cy="114" r="6" fill="#F59E0B" />
          <Circle cx="92" cy="114" r="6" fill="#F59E0B" />
        </Svg>
      );

    case 'vehicle-crane':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Tall crane boom */}
          <Line x1="68" y1="90" x2="132" y2="28" stroke="#D97706" strokeWidth={10} strokeLinecap="round" />
          <Line x1="132" y1="28" x2="132" y2="72" stroke="#475569" strokeWidth={3} />
          <Path d="M124 72 Q132 86 140 72" stroke="#1E293B" strokeWidth={4} fill="none" />
          {/* Truck base */}
          <Rect x="20" y="88" width="96" height="26" rx="8" fill="#F59E0B" />
          <Rect x="24" y="64" width="38" height="28" rx="6" fill="#FACC15" />
          <Rect x="30" y="70" width="22" height="16" rx="3" fill="#BAE6FD" />
          <Wheel cx={42} cy={118} r={14} />
          <Wheel cx={96} cy={118} r={14} />
        </Svg>
      );

    case 'vehicle-cement-mixer':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Rotating drum */}
          <Ellipse cx="62" cy="76" rx="42" ry="26" transform="rotate(-14 62 76)" fill="#F97316" stroke="#C2410C" strokeWidth={3} />
          <Line x1="36" y1="68" x2="88" y2="82" stroke="#FFFFFF" strokeWidth={6} />
          {/* Cab */}
          <Rect x="104" y="68" width="38" height="44" rx="8" fill="#EA580C" />
          <Rect x="112" y="74" width="22" height="18" rx="4" fill="#BAE6FD" />
          <Rect x="18" y="104" width="124" height="10" rx="5" fill="#334155" />
          <Wheel cx={44} cy={118} r={15} />
          <Wheel cx={118} cy={118} r={15} />
        </Svg>
      );

    case 'vehicle-road-roller':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="32" y="50" width="52" height="44" rx="8" fill="#EAB308" />
          <Rect x="42" y="58" width="32" height="22" rx="4" fill="#BAE6FD" />
          <Rect x="78" y="78" width="44" height="22" rx="6" fill="#CA8A04" />
          {/* Big heavy front roller drum */}
          <Circle cx="122" cy="108" r="26" fill="#64748B" stroke="#334155" strokeWidth={5} />
          <Circle cx="122" cy="108" r="9" fill="#FACC15" />
          <Wheel cx={48} cy={112} r={20} rim="#FACC15" />
        </Svg>
      );

    case 'vehicle-dumper':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Tilted dump bed */}
          <Path d="M18 52 L96 68 L90 104 L26 98 Z" fill="#F97316" stroke="#C2410C" strokeWidth={2.5} />
          {/* Cab */}
          <Rect x="98" y="64" width="42" height="46" rx="8" fill="#EA580C" />
          <Rect x="108" y="72" width="24" height="18" rx="4" fill="#BAE6FD" />
          <Rect x="22" y="102" width="118" height="10" rx="5" fill="#334155" />
          <Wheel cx={46} cy={118} r={16} />
          <Wheel cx={118} cy={118} r={16} />
        </Svg>
      );

    // 4. AIR VEHICLES (6)
    case 'vehicle-aeroplane':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M22 76 L44 50 L54 76 Z" fill="#0284C7" />
          <Path d="M68 74 L94 34 L110 38 L94 74 Z" fill="#38BDF8" />
          <Ellipse cx="82" cy="82" rx="58" ry="18" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth={3} />
          <Path d="M64 90 L90 128 L108 124 L92 90 Z" fill="#0EA5E9" />
          <Circle cx="62" cy="80" r="5" fill="#0284C7" />
          <Circle cx="80" cy="80" r="5" fill="#0284C7" />
          <Circle cx="98" cy="80" r="5" fill="#0284C7" />
        </Svg>
      );

    case 'vehicle-helicopter':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Top rotor */}
          <Line x1="34" y1="42" x2="136" y2="42" stroke="#1E293B" strokeWidth={6} strokeLinecap="round" />
          <Line x1="86" y1="42" x2="86" y2="62" stroke="#475569" strokeWidth={6} />
          {/* Tail boom */}
          <Line x1="26" y1="84" x2="64" y2="84" stroke="#0284C7" strokeWidth={10} strokeLinecap="round" />
          <Circle cx="24" cy="84" r="10" fill="none" stroke="#1E293B" strokeWidth={4} />
          {/* Cabin */}
          <Ellipse cx="92" cy="86" rx="40" ry="26" fill="#0EA5E9" />
          <Path d="M92 64 C112 64, 128 74, 128 88 L92 88 Z" fill="#BAE6FD" />
          {/* Landing skids */}
          <Line x1="60" y1="122" x2="124" y2="122" stroke="#334155" strokeWidth={6} strokeLinecap="round" />
          <Line x1="76" y1="108" x2="76" y2="122" stroke="#334155" strokeWidth={5} />
          <Line x1="108" y1="108" x2="108" y2="122" stroke="#334155" strokeWidth={5} />
        </Svg>
      );

    case 'vehicle-hot-air-balloon':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Balloon */}
          <Path d="M80 18 C118 18, 126 62, 102 96 L58 96 C34 62, 42 18, 80 18 Z" fill="#EC4899" />
          <Path d="M80 18 C96 18, 100 62, 88 96 L72 96 C60 62, 64 18, 80 18 Z" fill="#FACC15" />
          {/* Ropes & Basket */}
          <Line x1="66" y1="96" x2="68" y2="116" stroke="#78350F" strokeWidth={3} />
          <Line x1="94" y1="96" x2="92" y2="116" stroke="#78350F" strokeWidth={3} />
          <Rect x="62" y="116" width="36" height="24" rx="6" fill="#B45309" />
        </Svg>
      );

    case 'vehicle-rocket':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M66 116 L80 148 L94 116 Z" fill="#F97316" />
          <Path d="M72 116 L80 138 L88 116 Z" fill="#FACC15" />
          <Path d="M52 88 L28 116 L54 112 Z" fill="#EF4444" />
          <Path d="M108 88 L132 116 L106 112 Z" fill="#EF4444" />
          <Path d="M80 20 C106 42, 108 86, 104 116 L56 116 C52 86, 54 42, 80 20 Z" fill="#FFFFFF" stroke="#7C3AED" strokeWidth={3} />
          <Path d="M64 44 C72 28, 88 28, 96 44 Z" fill="#7C3AED" />
          <Circle cx="80" cy="74" r="15" fill="#38BDF8" stroke="#7C3AED" strokeWidth={4} />
        </Svg>
      );

    case 'vehicle-fighter-jet':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Swept delta wings */}
          <Path d="M22 86 L80 42 L94 86 Z" fill="#64748B" />
          <Path d="M22 86 L80 130 L94 86 Z" fill="#475569" />
          {/* Sleek fuselage */}
          <Path d="M18 86 L144 86 L112 72 L42 74 Z" fill="#334155" />
          <Path d="M18 86 L144 86 L112 96 L42 96 Z" fill="#475569" />
          {/* Cockpit */}
          <Ellipse cx="98" cy="78" rx="16" ry="6" fill="#38BDF8" />
          {/* Jet flame */}
          <Path d="M18 80 L4 86 L18 92 Z" fill="#F97316" />
        </Svg>
      );

    case 'vehicle-glider':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Ultra-long slender wings */}
          <Path d="M12 68 L148 92 L144 100 L10 76 Z" fill="#06B6D4" />
          <Ellipse cx="82" cy="84" rx="46" ry="10" fill="#FFFFFF" stroke="#0891B2" strokeWidth={3} />
          <Path d="M36 82 L26 62 L44 78 Z" fill="#0891B2" />
          <Ellipse cx="102" cy="82" rx="12" ry="5" fill="#BAE6FD" />
        </Svg>
      );

    // 5. WATER VEHICLES (5)
    case 'vehicle-ship':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="64" y="34" width="14" height="24" rx="3" fill="#EF4444" />
          <Rect x="86" y="34" width="14" height="24" rx="3" fill="#EF4444" />
          <Rect x="42" y="56" width="76" height="34" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={2.5} />
          <Circle cx="58" cy="72" r="5" fill="#38BDF8" />
          <Circle cx="80" cy="72" r="5" fill="#38BDF8" />
          <Circle cx="102" cy="72" r="5" fill="#38BDF8" />
          <Path d="M20 88 L140 88 L126 122 L34 122 Z" fill="#1D4ED8" />
          <Waves />
        </Svg>
      );

    case 'vehicle-boat':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Rowboat with oars */}
          <Line x1="56" y1="90" x2="36" y2="120" stroke="#78350F" strokeWidth={5} strokeLinecap="round" />
          <Line x1="104" y1="90" x2="124" y2="120" stroke="#78350F" strokeWidth={5} strokeLinecap="round" />
          <Path d="M26 84 L134 84 L116 118 L44 118 Z" fill="#0284C7" />
          <Rect x="46" y="76" width="68" height="10" rx="4" fill="#F59E0B" />
          <Waves />
        </Svg>
      );

    case 'vehicle-sailboat':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="77" y="26" width="6" height="74" fill="#78350F" />
          <Path d="M83 30 L130 92 L83 92 Z" fill="#EF4444" />
          <Path d="M77 38 L38 92 L77 92 Z" fill="#FACC15" />
          <Path d="M24 98 L136 98 L120 124 L40 124 Z" fill="#0EA5E9" />
          <Waves />
        </Svg>
      );

    case 'vehicle-submarine':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          {/* Periscope */}
          <Path d="M78 58 L78 34 L94 34" stroke="#CA8A04" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Rect x="64" y="54" width="32" height="20" rx="6" fill="#EAB308" />
          {/* Yellow hull */}
          <Ellipse cx="82" cy="96" rx="54" ry="26" fill="#FACC15" stroke="#CA8A04" strokeWidth={3} />
          {/* Portholes */}
          <Circle cx="58" cy="96" r="9" fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3} />
          <Circle cx="84" cy="96" r="9" fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3} />
          <Circle cx="110" cy="96" r="9" fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3} />
          {/* Bubbles */}
          <Circle cx="24" cy="52" r="5" fill="#7DD3FC" />
          <Circle cx="34" cy="36" r="7" fill="#7DD3FC" />
        </Svg>
      );

    case 'vehicle-speedboat':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M64 74 L94 74 L112 94 L56 94 Z" fill="#BAE6FD" />
          <Path d="M22 92 L142 92 L118 120 L30 120 Z" fill="#EF4444" />
          <Rect x="26" y="102" width="102" height="6" fill="#FFFFFF" />
          <Waves />
        </Svg>
      );

    // 6. RAILWAY VEHICLES (5)
    case 'vehicle-train':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Circle cx="116" cy="34" r="10" fill="#E2E8F0" />
          <Circle cx="132" cy="24" r="13" fill="#E2E8F0" />
          <Rect x="104" y="46" width="16" height="24" rx="4" fill="#1E293B" />
          <Rect x="26" y="44" width="46" height="68" rx="8" fill="#2563EB" />
          <Rect x="34" y="54" width="30" height="22" rx="4" fill="#BAE6FD" />
          <Rect x="68" y="68" width="66" height="44" rx="10" fill="#3B82F6" />
          <Path d="M132 112 L148 112 L134 94 Z" fill="#F59E0B" />
          <Wheel cx={46} cy={118} r={15} rim="#EF4444" />
          <Wheel cx={86} cy={118} r={13} rim="#EF4444" />
          <Wheel cx={116} cy={118} r={13} rim="#EF4444" />
        </Svg>
      );

    case 'vehicle-passenger-train':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="16" y="52" width="128" height="58" rx="12" fill="#0284C7" />
          <Rect x="16" y="88" width="128" height="8" fill="#FACC15" />
          <Rect x="26" y="62" width="22" height="20" rx="4" fill="#BAE6FD" />
          <Rect x="54" y="62" width="22" height="20" rx="4" fill="#BAE6FD" />
          <Rect x="82" y="62" width="22" height="20" rx="4" fill="#BAE6FD" />
          <Rect x="110" y="62" width="24" height="20" rx="4" fill="#BAE6FD" />
          <Line x1="10" y1="126" x2="150" y2="126" stroke="#475569" strokeWidth={5} />
          <Wheel cx={42} cy={114} r={12} />
          <Wheel cx={74} cy={114} r={12} />
          <Wheel cx={118} cy={114} r={12} />
        </Svg>
      );

    case 'vehicle-metro-train':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M18 54 L126 54 C138 54, 144 68, 144 82 L144 108 L18 108 Z" fill="#FFFFFF" stroke="#7C3AED" strokeWidth={3.5} />
          <Rect x="18" y="88" width="126" height="10" fill="#7C3AED" />
          <Rect x="28" y="62" width="26" height="22" rx="5" fill="#DDD6FE" />
          <Rect x="62" y="62" width="26" height="22" rx="5" fill="#DDD6FE" />
          <Path d="M98 62 L126 62 L136 84 L98 84 Z" fill="#38BDF8" />
          <Line x1="10" y1="122" x2="150" y2="122" stroke="#64748B" strokeWidth={5} />
          <Wheel cx={44} cy={112} r={10} />
          <Wheel cx={116} cy={112} r={10} />
        </Svg>
      );

    case 'vehicle-bullet-train':
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Path d="M14 58 L98 58 C124 58, 146 84, 148 106 L14 106 Z" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth={3.5} />
          <Rect x="14" y="88" width="126" height="8" fill="#0EA5E9" />
          <Rect x="26" y="66" width="20" height="14" rx="4" fill="#0284C7" />
          <Rect x="54" y="66" width="20" height="14" rx="4" fill="#0284C7" />
          <Path d="M84 66 L108 66 L122 80 L84 80 Z" fill="#1E293B" />
          <Line x1="10" y1="120" x2="150" y2="120" stroke="#94A3B8" strokeWidth={5} />
        </Svg>
      );

    default:
      // Toy Train
      return (
        <Svg width={size} height={size} viewBox="0 0 160 160">
          <Rect x="100" y="48" width="14" height="24" rx="4" fill="#FACC15" />
          <Rect x="24" y="48" width="44" height="60" rx="10" fill="#EC4899" />
          <Rect x="32" y="58" width="28" height="20" rx="5" fill="#FEF08A" />
          <Rect x="64" y="70" width="66" height="38" rx="10" fill="#38BDF8" />
          <Circle cx="122" cy="88" r="7" fill="#FACC15" />
          <Wheel cx={46} cy={114} r={15} rim="#FACC15" />
          <Wheel cx={84} cy={114} r={13} rim="#22C55E" />
          <Wheel cx={114} cy={114} r={13} rim="#EF4444" />
        </Svg>
      );
  }
};
