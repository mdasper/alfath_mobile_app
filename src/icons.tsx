import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import {
  Bell, BookOpen, Briefcase, Calculator, CalendarCheck, CalendarDays, ClipboardCheck,
  ClipboardList, FlaskConical, Globe2, GraduationCap, Home, IndianRupee, Languages,
  LayoutDashboard, LineChart, Megaphone, NotebookPen, ShieldCheck, Sparkles,
  Trophy, User, UserCheck, Users, Video, Wallet,
} from 'lucide-react-native';
import { C } from './theme';

export const Icons = {
  home: Home, courses: BookOpen, live: Video, schedule: CalendarDays, profile: User,
  assignments: ClipboardList, fees: IndianRupee, results: LineChart, notices: Bell,
  maths: Calculator, sciences: FlaskConical, english: Languages, social: Globe2,
  commerce: Briefcase, skills: Sparkles, students: GraduationCap, staff: Users,
  dashboard: LayoutDashboard, attendance: CalendarCheck, checked: ClipboardCheck,
  announcement: Megaphone, wallet: Wallet, trophy: Trophy, shield: ShieldCheck,
  userCheck: UserCheck, notebook: NotebookPen,
} as const;
export type IconName = keyof typeof Icons;

/** Modern duotone icon in a soft gold tile, with a spring pop entrance. */
export function IconTile({ name, size = 46, index = 0, dark = false }: { name: IconName; size?: number; index?: number; dark?: boolean }) {
  const Icon = Icons[name];
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.spring(v, {
      toValue: 1, delay: Math.min(index, 8) * 60,
      speed: 16, bounciness: 10, useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [index, v]);
  return (
    <Animated.View
      style={[
        s.tile,
        {
          width: size, height: size, borderRadius: size * 0.34,
          backgroundColor: dark ? C.deep : C.goldSoft,
          borderColor: dark ? C.gold : '#EBD9B4',
          opacity: v,
          transform: [
            { scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) },
            { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) },
          ],
        },
      ]}
    >
      <View style={[s.glow, { backgroundColor: dark ? 'rgba(217,150,43,0.35)' : 'rgba(217,150,43,0.18)' }]} />
      <Icon
        size={size * 0.52}
        color={dark ? C.goldLight : C.goldDark}
        fill={dark ? 'rgba(217,150,43,0.45)' : 'rgba(217,150,43,0.38)'}
        strokeWidth={2.1}
      />
    </Animated.View>
  );
}

/** Filled/duotone glyph for the bottom nav and inline use. */
export function DuoIcon({ name, focused = false, size = 23 }: { name: IconName; focused?: boolean; size?: number }) {
  const Icon = Icons[name];
  return (
    <Icon
      size={size}
      color={focused ? C.goldDark : '#A08B72'}
      fill={focused ? 'rgba(217,150,43,0.55)' : 'rgba(217,150,43,0.14)'}
      strokeWidth={focused ? 2.4 : 2}
    />
  );
}

const s = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, overflow: 'hidden' },
  glow: { position: 'absolute', width: '72%', height: '72%', borderRadius: 999, top: -8, right: -8 },
});
