import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Bar, Card, Header, Screen, Skeleton } from '@/src/ui';
import { courses } from '@/src/data';
import { C } from '@/src/theme';

export default function Courses() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, []);
  return (
    <Screen>
      <Header title="My Courses" sub="Your one-to-one subjects" />
      {loading
        ? [0, 1, 2, 3].map((i) => <Skeleton key={i} height={150} />)
        : courses.map((c) => (
            <Card key={c.id} onPress={() => router.push(`/course/${c.id}`)}>
              <View style={[s.dot, { backgroundColor: c.color }]} />
              <Text style={s.subject}>{c.subject}</Text>
              <Text style={s.sub}>{c.teacher} · {c.lessons}</Text>
              <Text style={s.next}>Next: {c.next}</Text>
              <Bar value={c.progress} color={c.color} />
              <Text style={s.pct}>{c.progress}% completed</Text>
            </Card>
          ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  dot: { width: 14, height: 14, borderRadius: 7, marginBottom: 10 },
  subject: { fontSize: 21, fontWeight: '900', color: C.ink },
  sub: { color: C.muted, marginTop: 4 },
  next: { color: C.emerald, fontWeight: '700', marginVertical: 12 },
  pct: { color: C.muted, marginTop: 8 },
});
