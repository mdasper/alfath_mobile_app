import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { GraduationCap, Sparkles } from 'lucide-react-native';
import { Btn, Chip, FadeInUp, HeroGlow, PopIn } from '@/src/ui';
import { C } from '@/src/theme';

export default function Welcome() {
  return (
    <View style={s.page}>
      <HeroGlow />
      <PopIn>
        <View style={s.logo}>
          <GraduationCap size={52} color={C.gold} />
        </View>
      </PopIn>
      <FadeInUp index={1}>
        <Chip label="AL-FATH ONLINE ACADEMY" />
      </FadeInUp>
      <FadeInUp index={2}>
        <Text style={s.title}>Learn one-to-one,{'\n'}from home.</Text>
      </FadeInUp>
      <FadeInUp index={3}>
        <Text style={s.sub}>
          Personal online tuition for Classes 4–12. Live classes, homework, results and fees — all in one place.
        </Text>
      </FadeInUp>
      <FadeInUp index={4}>
        <Btn label="Get Started" gold onPress={() => router.push('/login')} />
      </FadeInUp>
      <FadeInUp index={5}>
        <View style={s.noteRow}>
          <Sparkles size={15} color={C.gold} />
          <Text style={s.note}>Preview with sample data</Text>
        </View>
      </FadeInUp>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.deep, padding: 26, paddingTop: 90, gap: 18, overflow: 'hidden' },
  logo: { width: 104, height: 104, borderRadius: 52, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  title: { color: C.white, fontSize: 40, lineHeight: 46, fontWeight: '900' },
  sub: { color: '#d1fae5', fontSize: 17, lineHeight: 25 },
  noteRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  note: { color: '#a7f3d0' },
});
