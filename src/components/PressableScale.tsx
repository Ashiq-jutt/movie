import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = PressableProps & {
  style?: StyleProp<ViewStyle>;
  /** How far the surface dips on press. */
  to?: number;
  children: React.ReactNode;
};

/**
 * Every tappable surface in the mockups is a raised, glossy card, so they all
 * get the same subtle press-in.
 *
 * The transform is applied to the Pressable itself rather than to an inner
 * wrapper, so callers can pass layout and positioning styles (`position:
 * absolute`, margins, flex) and have them behave normally. Driven on the
 * native thread.
 */
export const PressableScale: React.FC<Props> = ({
  style,
  to = 0.95,
  children,
  onPressIn,
  onPressOut,
  ...rest
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const animate = (value: number) =>
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();

  return (
    <AnimatedPressable
      {...rest}
      onPressIn={e => {
        animate(to);
        onPressIn?.(e);
      }}
      onPressOut={e => {
        animate(1);
        onPressOut?.(e);
      }}
      style={[style, { transform: [{ scale }] }]}
    >
      {children}
    </AnimatedPressable>
  );
};
