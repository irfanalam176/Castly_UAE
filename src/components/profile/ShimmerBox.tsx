// components/comman/ShimmerBox.tsx  ← recommended, reuse everywhere
import React, { useEffect } from 'react';
import Animated, {
  useSharedValue, useAnimatedStyle,
  withRepeat, withTiming, interpolate, Easing,
} from 'react-native-reanimated';

const ShimmerBox = ({ width, height, borderRadius = 8, style }: any) => {
  const shimmer = useSharedValue(0);
  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      -1, true,
    );
  }, []);
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 1], [0.4, 0.85]),
  }));
  return (
    <Animated.View
      style={[{ width, height, borderRadius, backgroundColor: '#E2E8F0' }, animatedStyle, style]}
    />
  );
};

export default ShimmerBox;