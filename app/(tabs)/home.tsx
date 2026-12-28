import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Bell, ClipboardList, IndianRupee, LineChart, Video } from 'lucide-react-native';
import { Bar, Btn, Card, Chip, HeroGlow, PressScale, ProgressRing, PulseDot, Screen } from '@/src/ui';
import { courses, student } from '@/src/data';
import { C } from '@/src/theme';

const tiles = [
  ['Assignments', ClipboardList, '/assignments'],
  ['Fees', IndianRupee, '/fees'],
  ['Results', LineChart, '/results'],
  ['Notices', Bell, '/notices'],
] as const;

export default function Home() {
  return (
    <Screen>
      <View style={s.top}>
        <View>
          <Text style={s.hi}>Assalamu alaikum,</Text>
          <Text style={s.name}>{student.name}</Text>
          <Text style={s.sub}>{student.className} · {student.board}</Text>
        </View>
        <PressScale style={s.bell} onPress={() => router.push('/notices')} accessibilityLabel="Notices">
          <Bell color={C.deep} />
          <View style={s.badge} />
        </PressScale>
      </View>

      <Card style={s.hero}>
        <HeroGlow />
        <View style={s.heroRow}>
          <View style={{ flex: 1, gap: 10 }}>
            <View style={s.liveRow}>
              <PulseDot />
              <Chip label="NEXT LIVE CLASS" />
            </View>
            <Text style={s.heroTitle}>Mathematics · Algebra</Text>
            <Text style={s.heroSub}>Today, 5:00 PM with Ms. Farhana</Text>
          </View>
          <ProgressRing value={78} size={104} label="Maths" />
        </View>
        <Btn label="Join Live Class" gold onPress={() => router.push('/(tabs)/live')} />
      </Card>

      <View style={s.grid}>
        {tiles.map(([label, Icon, path]) => (
          <PressScale key={label} style={s.tile} onPress={() => router.push(path as never)} accessibilityLabel={label}>
            <View style={s.tileIcon}>
              <Icon color={C.emerald} size={22} />
            </View>
            <Text style={s.tileText}>{label}</Text>
          </PressScale>
        ))}
      </View>

      <Text style={s.section}>My progress</Text>
      {courses.slice(0, 3).map((c, i) => (
        <Card key={c.id} onPress={() => router.push(`/course/${c.id}`)}>
          <View style={s.row}>
            <Text style={s.bold}>{c.subject}</Text>
            <Text style={s.pct}>{c.progress}%</Text>
          </View>
          <Bar value={c.progress} color={c.color} />
        </Card>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hi: { color: C.muted },
  name: { fontSize: 28, fontWeight: '900', color: C.ink },
  sub: { color: C.muted, marginTop: 2 },
  bell: { width: 46, height: 46, borderRadius: 23, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: 10, right: 11, width: 9, height: 9, borderRadius: 5, backgroundColor: C.red, borderWidth: 1.5, borderColor: C.white },
  hero: { backgroundColor: C.deep, gap: 14 },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  liveRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  heroTitle: { color: C.white, fontSize: 23, fontWeight: '900' },
  heroSub: { color: '#d1fae5' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { width: '47%', backgroundColor: C.white, borderRadius: 20, padding: 18, gap: 10, borderWidth: 1, borderColor: C.line },
  tileIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: C.mint, alignItems: 'center', justifyContent: 'center' },
  tileText: { fontWeight: '800', color: C.ink },
  section: { fontSize: 20, fontWeight: '900', color: C.ink },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  bold: { fontWeight: '800', color: C.ink },
  pct: { fontWeight: '800', color: C.emerald },
});
