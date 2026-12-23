import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleProp, ViewStyle } from 'react-native';

interface BouncyCardProps {
  children: React.ReactNode;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  accessibilityLabel?: string;
  /** Increment to trigger a gentle horizontal wiggle (wrong guess) */
  wiggleTrigger?: number;
  /** Increment to trigger a joyful pop bounce (correct guess / tap) */
  popTrigger?: number;
}

export const BouncyCard: React.FC<BouncyCardProps> = ({
  children,
  onPress,
  style,
  disabled = false,
  accessibilityLabel,
  wiggleTrigger = 0,
  popTrigger = 0,
}) => {
  const scale = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (wiggleTrigger > 0) {
      Animated.sequence([
        Animated.timing(translateX, { toValue: -10, duration: 55, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 10, duration: 55, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: -8, duration: 55, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 8, duration: 55, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 0, duration: 55, useNativeDriver: true }),
      ]).start();
    }
  }, [wiggleTrigger, translateX]);

  useEffect(() => {
    if (popTrigger > 0) {
      Animated.sequence([
        Animated.spring(scale, { toValue: 1.09, friction: 4, tension: 180, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, friction: 5, tension: 140, useNativeDriver: true }),
      ]).start();
    }
  }, [popTrigger, scale]);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.94,
      friction: 6,
      tension: 200,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 160,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={[
          style,
          {
            transform: [{ scale }, { translateX }],
          },
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
};
