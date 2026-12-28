import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Check } from 'lucide-react-native';
import { C } from './theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/** Smooth staggered entrance: fade + rise, one card after another. */
export function FadeInUp({ children, index = 0, style }: { children: React.ReactNode; index?: number; style?: StyleProp<ViewStyle> }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.timing(v, {
      toValue: 1,
      duration: 520,
      delay: Math.min(index, 8) * 70,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [index, v]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: v,
          transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Tactile press feedback: gentle scale down, spring back. */
export function PressScale({ children, style, onPress, ...rest }: PressableProps & { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (value: number) =>
    Animated.spring(scale, { toValue: value, useNativeDriver: true, speed: 40, bounciness: value === 1 ? 6 : 0 }).start();
  return (
    <Pressable {...rest} onPress={onPress} onPressIn={() => to(0.97)} onPressOut={() => to(1)}>
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}

/** Progress bar that fills smoothly on mount / value change. */
export function AnimatedBar({ value, color = C.emerald, delay = 150 }: { value: number; color?: string; delay?: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.timing(v, {
      toValue: Math.max(0, Math.min(100, value)),
      duration: 900,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    });
    anim.start();
    return () => anim.stop();
  }, [value, delay, v]);
  const width = v.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });
  return (
    <View style={s.bar}>
      <Animated.View style={[s.fill, { width: width as never, backgroundColor: color }]} />
    </View>
  );
}

/** Animated progress ring with counting percentage in the middle. */
export function ProgressRing({ value, size = 118, stroke = 11, color = C.gold, label }: { value: number; size?: number; stroke?: number; color?: string; label?: string }) {
  const v = useRef(new Animated.Value(0)).current;
  const [shown, setShown] = useState(0);
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  useEffect(() => {
    const id = v.addListener(({ value: val }) => setShown(Math.round(val)));
    const anim = Animated.timing(v, {
      toValue: Math.max(0, Math.min(100, value)),
      duration: 1100,
      delay: 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    });
    anim.start();
    return () => {
      anim.stop();
      v.removeListener(id);
    };
  }, [value, v]);
  const dashOffset = v.interpolate({ inputRange: [0, 100], outputRange: [circumference, 0] });
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.18)" strokeWidth={stroke} fill="none" />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={dashOffset as never}
        />
      </Svg>
      <Text style={s.ringValue}>{shown}%</Text>
      {label ? <Text style={s.ringLabel}>{label}</Text> : null}
    </View>
  );
}

/** Live pulse: expanding soft rings around a dot. */
export function PulseDot({ color = '#22c55e', size = 12 }: { color?: string; size?: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(v, { toValue: 1, duration: 1600, easing: Easing.out(Easing.quad), useNativeDriver: true }),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  const ring = (offset: number) => ({
    position: 'absolute' as const,
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: color,
    opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] }),
    transform: [
      {
        scale: Animated.add(
          v.interpolate({ inputRange: [0, 1], outputRange: [1, 3.2] }),
          new Animated.Value(offset),
        ),
      },
    ],
  });
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={ring(0)} />
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, borderWidth: 2, borderColor: C.white }} />
    </View>
  );
}

/** Subtle slow-moving glow orbs for hero cards (kept soft, never messy). */
export function HeroGlow() {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 5200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: 5200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[
          s.orb,
          {
            width: 190,
            height: 190,
            borderRadius: 95,
            backgroundColor: 'rgba(245,158,11,0.16)',
            top: -80,
            right: -50,
            transform: [
              { translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, -26] }) },
              { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, 18] }) },
            ],
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          s.orb,
          {
            width: 150,
            height: 150,
            borderRadius: 75,
            backgroundColor: 'rgba(52,211,153,0.14)',
            bottom: -70,
            left: -40,
            transform: [
              { translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, 22] }) },
              { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -14] }) },
            ],
          },
        ]}
      />
    </>
  );
}

/** Shimmering skeleton placeholder while content settles in. */
export function Skeleton({ height = 92, radius = 22 }: { height?: number; radius?: number }) {
  const v = useRef(new Animated.Value(0.45)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 750, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0.45, duration: 750, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return <Animated.View style={{ height, borderRadius: radius, backgroundColor: '#e3ede7', opacity: v }} />;
}

/** Success check that springs in — fees paid, homework submitted, class joined. */
export function SuccessCheck({ size = 64 }: { size?: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.spring(v, { toValue: 1, useNativeDriver: true, speed: 14, bounciness: 12 });
    anim.start();
    return () => anim.stop();
  }, [v]);
  return (
    <Animated.View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: C.emerald,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        opacity: v,
        transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) }],
      }}
    >
      <Check size={size * 0.52} color={C.white} strokeWidth={3} />
    </Animated.View>
  );
}

/** Logo / avatar pop-in with a soft spring. */
export function PopIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.spring(v, { toValue: 1, delay, useNativeDriver: true, speed: 12, bounciness: 10 });
    anim.start();
    return () => anim.stop();
  }, [delay, v]);
  return (
    <Animated.View style={{ opacity: v, transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }}>
      {children}
    </Animated.View>
  );
}

const s = StyleSheet.create({
  bar: { height: 8, borderRadius: 8, backgroundColor: '#e7eeea', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 8 },
  ringValue: { color: C.white, fontSize: 30, fontWeight: '900' },
  ringLabel: { color: '#d1fae5', fontSize: 12, fontWeight: '700', marginTop: 2 },
  orb: { position: 'absolute' },
});
