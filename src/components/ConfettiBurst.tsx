import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

interface Props {
  visible: boolean;
}

const PARTICLES = [
  { emoji: '⭐', x: -110, y: -90 },
  { emoji: '🎉', x: 105, y: -85 },
  { emoji: '✨', x: -75, y: -145 },
  { emoji: '🌟', x: 75, y: -140 },
  { emoji: '🎈', x: 0, y: -165 },
  { emoji: '💛', x: -130, y: -20 },
  { emoji: '🎊', x: 130, y: -25 },
  { emoji: '⭐', x: -45, y: -60 },
  { emoji: '✨', x: 50, y: -65 },
];

export const ConfettiBurst: React.FC<Props> = ({ visible }) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: 950,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, progress]);

  if (!visible) return null;

  return (
    <View style={styles.overlay} pointerEvents="none">
      {PARTICLES.map((p, idx) => {
        const translateX = progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, p.x],
        });
        const translateY = progress.interpolate({
          inputRange: [0, 0.7, 1],
          outputRange: [0, p.y, p.y + 30],
        });
        const opacity = progress.interpolate({
          inputRange: [0, 0.15, 0.75, 1],
          outputRange: [0, 1, 1, 0],
        });
        const scale = progress.interpolate({
          inputRange: [0, 0.35, 1],
          outputRange: [0.4, 1.35, 0.85],
        });

        return (
          <Animated.View
            key={idx}
            style={[
              styles.particle,
              {
                opacity,
                transform: [{ translateX }, { translateY }, { scale }],
              },
            ]}
          >
            <Text style={styles.emoji}>{p.emoji}</Text>
          </Animated.View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },
  particle: {
    position: 'absolute',
  },
  emoji: {
    fontSize: 34,
  },
});
