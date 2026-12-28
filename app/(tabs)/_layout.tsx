import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { Tabs } from 'expo-router';
import { BookOpen, CalendarDays, Home, User, Video } from 'lucide-react-native';
import { C, shadow } from '@/src/theme';

const TABS = [
  { name: 'home', title: 'Home', Icon: Home },
  { name: 'courses', title: 'Courses', Icon: BookOpen },
  { name: 'live', title: 'Live', Icon: Video },
  { name: 'schedule', title: 'Schedule', Icon: CalendarDays },
  { name: 'profile', title: 'Profile', Icon: User },
] as const;

function TabItem({ focused, title, Icon, onPress }: { focused: boolean; title: string; Icon: typeof Home; onPress: () => void }) {
  const v = useRef(new Animated.Value(focused ? 1 : 0)).current;
  useEffect(() => {
    Animated.spring(v, { toValue: focused ? 1 : 0, useNativeDriver: true, speed: 18, bounciness: 8 }).start();
  }, [focused, v]);
  return (
    <Pressable style={s.item} onPress={onPress} accessibilityLabel={title} accessibilityState={{ selected: focused }}>
      <Animated.View
        style={{
          alignItems: 'center',
          gap: 3,
          transform: [
            { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -3] }) },
            { scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }) },
          ],
        }}
      >
        <Icon size={23} color={focused ? C.emerald : '#94a39d'} strokeWidth={focused ? 2.6 : 2} />
        <Text style={[s.label, focused && s.labelActive]}>{title}</Text>
      </Animated.View>
    </Pressable>
  );
}

/** Floating tab bar with a pill indicator that slides between tabs. */
function AnimatedTabBar({ state, emitter, navigateToTab }: { state: { index: number; routes: { key: string; name: string }[] }; emitter: { emit: (e: { type: 'tabPress'; target: string; canPreventDefault: boolean }) => { defaultPrevented: boolean } }; navigateToTab: (routeKey: string) => void }) {
  const [width, setWidth] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const tabW = width > 0 ? (width - 16) / TABS.length : 0;
  useEffect(() => {
    if (!tabW) return;
    Animated.timing(x, {
      toValue: 8 + state.index * tabW,
      duration: 380,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [state.index, tabW, x]);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);
  return (
    <View style={s.wrap} onLayout={onLayout}>
      <View style={s.bar}>
        {tabW > 0 ? (
          <Animated.View style={[s.pill, { width: tabW, transform: [{ translateX: x }] }]} />
        ) : null}
        {state.routes.map((route, i) => {
          const tab = TABS.find((t) => t.name === route.name) ?? TABS[0];
          return (
            <TabItem
              key={route.key}
              focused={state.index === i}
              title={tab.title}
              Icon={tab.Icon}
              onPress={() => {
                const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (state.index !== i && !event.defaultPrevented) navigateToTab(route.key);
              }}
            />
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <AnimatedTabBar state={props.state} emitter={props.emitter as never} navigateToTab={props.navigateToTab} />}
      screenOptions={{ headerShown: false, animation: 'shift' }}
    >
      {TABS.map((t) => (
        <Tabs.Screen key={t.name} name={t.name} options={{ title: t.title }} />
      ))}
    </Tabs>
  );
}

const s = StyleSheet.create({
  wrap: { position: 'absolute', left: 16, right: 16, bottom: 18 },
  bar: {
    flexDirection: 'row',
    backgroundColor: C.white,
    borderRadius: 26,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: C.line,
    ...shadow,
  },
  pill: {
    position: 'absolute',
    top: 8,
    bottom: 8,
    left: 0,
    borderRadius: 18,
    backgroundColor: C.mint,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  label: { fontSize: 11, fontWeight: '700', color: '#94a39d' },
  labelActive: { color: C.emerald },
});
