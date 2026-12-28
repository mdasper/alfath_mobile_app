import { StyleSheet, Text, View } from 'react-native';
import { Bar, Card, Header, HeroGlow, ProgressRing, Screen } from '@/src/ui';
import { results } from '@/src/data';
import { C } from '@/src/theme';

export default function Results() {
  return (
    <Screen>
      <Header title="Results" sub="Latest monthly test" back />
      <Card style={s.hero}>
        <HeroGlow />
        <ProgressRing value={86} size={140} stroke={13} label="Overall" />
        <Text style={s.heroSub}>Great progress — keep it up!</Text>
      </Card>
      {results.map(([subj, v]) => (
        <Card key={String(subj)}>
          <View style={s.row}>
            <Text style={s.h}>{subj}</Text>
            <Text style={s.pct}>{v}%</Text>
          </View>
          <Bar value={Number(v)} />
        </Card>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: C.deep, alignItems: 'center', gap: 12, paddingVertical: 26 },
  heroSub: { color: '#F7E8CC', fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  h: { fontWeight: '800', color: C.ink },
  pct: { fontWeight: '900', color: C.emerald },
});
