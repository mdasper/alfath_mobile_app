import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Btn, Card, Chip, Header, PressScale, Screen } from '@/src/ui';
import { IconTile } from '@/src/icons';
import { academy, assignments, results, sampleStudents, staffClasses } from '@/src/data';
import { C } from '@/src/theme';

export default function Staff() {
  const [present, setPresent] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  return (
    <Screen>
      <Header title="Staff Dashboard" sub={`${academy.shortName} · sample data`} back />

      <Text style={s.section}>My classes</Text>
      {staffClasses.map(([name, when, topic], i) => (
        <Card key={name}>
          <View style={s.row}><IconTile name="live" index={i} /><View style={{ flex: 1 }}><Text style={s.h}>{name}</Text><Text style={s.muted}>{when} · {topic}</Text></View></View>
          <View style={{ marginTop: 12 }}><Btn label="Start Live Class" gold onPress={() => router.push('/(tabs)/live')} /></View>
        </Card>
      ))}

      <Text style={s.section}>Students & attendance</Text>
      <Text style={s.muted}>Tap a student to mark present / absent (sample).</Text>
      {sampleStudents.map(([name, meta], i) => {
        const isPresent = present[name] !== false;
        return (
          <Card key={name} onPress={() => setPresent((p) => ({ ...p, [name]: !isPresent }))}>
            <View style={s.row}>
              <IconTile name={isPresent ? 'userCheck' : 'students'} index={i} dark={!isPresent} />
              <View style={{ flex: 1 }}><Text style={s.h}>{name}</Text><Text style={s.muted}>{meta}</Text></View>
              <Chip label={isPresent ? 'PRESENT' : 'ABSENT'} />
            </View>
          </Card>
        );
      })}

      <Text style={s.section}>Assignments to check</Text>
      {assignments.map(([title, subj, due], i) => {
        const done = checked[String(title)];
        return (
          <Card key={String(title)}>
            <View style={s.row}><IconTile name="checked" index={i} /><View style={{ flex: 1 }}><Text style={s.h}>{title}</Text><Text style={s.muted}>{subj} · {due}</Text></View></View>
            <View style={{ marginTop: 12 }}>
              <Btn label={done ? 'Checked ✓' : 'Mark Checked'} gold={!done} onPress={() => setChecked((p) => ({ ...p, [String(title)]: true }))} />
            </View>
          </Card>
        );
      })}

      <Text style={s.section}>Recent results</Text>
      {results.map(([subject, mark], i) => (
        <Card key={String(subject)}>
          <View style={s.row}><IconTile name="trophy" index={i} /><View style={{ flex: 1 }}><Text style={s.h}>{subject}</Text><Text style={s.muted}>Class average (sample)</Text></View><Text style={s.mark}>{mark}%</Text></View>
        </Card>
      ))}
      <Btn label="Log out" onPress={() => router.replace('/')} />
    </Screen>
  );
}

const s = StyleSheet.create({
  section: { fontSize: 20, fontWeight: '900', color: C.ink, marginTop: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  h: { fontWeight: '900', color: C.ink, fontSize: 16 },
  muted: { color: C.muted, marginTop: 3, lineHeight: 20 },
  mark: { fontSize: 20, fontWeight: '900', color: C.goldDark },
});
