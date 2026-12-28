import React from 'react';
import { ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { C, shadow } from './theme';
import { AnimatedBar, FadeInUp, PressScale } from './motion';

export { AnimatedBar as Bar };
export { FadeInUp, PressScale, ProgressRing, PulseDot, HeroGlow, Skeleton, SuccessCheck, PopIn } from './motion';

/** Every screen's sections rise in one after another. */
export const Screen = ({ children }: { children: React.ReactNode }) => (
  <ScrollView style={s.screen} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
    {React.Children.map(children, (child, i) =>
      child == null || child === false ? child : (
        <FadeInUp key={i} index={i}>
          {child}
        </FadeInUp>
      ),
    )}
  </ScrollView>
);

export const Header = ({ title, sub, back }: { title: string; sub?: string; back?: boolean }) => (
  <View style={s.head}>
    {back ? (
      <PressScale style={s.back} onPress={() => router.back()} accessibilityLabel="Go back">
        <ChevronLeft size={22} color={C.deep} />
      </PressScale>
    ) : null}
    <View style={{ flex: 1 }}>
      <Text style={s.title}>{title}</Text>
      {sub ? <Text style={s.sub}>{sub}</Text> : null}
    </View>
  </View>
);

export const Card = ({
  children,
  style,
  onPress,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}) =>
  onPress ? (
    <PressScale style={[s.card, style]} onPress={onPress}>
      {children}
    </PressScale>
  ) : (
    <View style={[s.card, style]}>{children}</View>
  );

export const Btn = ({ label, onPress, gold }: { label: string; onPress?: () => void; gold?: boolean }) => (
  <PressScale style={[s.btn, gold ? { backgroundColor: C.gold } : null]} onPress={onPress} accessibilityLabel={label}>
    <Text style={[s.btnText, gold ? { color: C.deep } : null]}>{label}</Text>
  </PressScale>
);

export const Chip = ({ label }: { label: string }) => (
  <View style={s.chip}>
    <Text style={s.chipText}>{label}</Text>
  </View>
);

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9EF' },
  content: { padding: 20, paddingTop: 56, paddingBottom: 110, gap: 16 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { width: 42, height: 42, borderRadius: 21, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', ...shadow },
  title: { fontSize: 28, fontWeight: '800', color: C.ink },
  sub: { color: C.muted, marginTop: 3 },
  card: { backgroundColor: C.white, borderRadius: 22, padding: 18, borderWidth: 1, borderColor: C.line, overflow: 'hidden', ...shadow },
  btn: { backgroundColor: C.emerald, borderRadius: 16, paddingVertical: 16, alignItems: 'center' },
  btnText: { color: C.white, fontWeight: '800', fontSize: 16 },
  chip: { alignSelf: 'flex-start', backgroundColor: C.goldSoft, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  chipText: { color: '#7A4E0E', fontWeight: '700', fontSize: 12 },
});
