import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Btn, Card, Chip, Header, Screen } from '@/src/ui';
import { IconTile, type IconName } from '@/src/icons';
import { academy, adminStats, feeRows, notices, programmes, sampleStaff, sampleStudents } from '@/src/data';
import { C } from '@/src/theme';

export default function Admin() {
  const [notice, setNotice] = useState('');
  const [sent, setSent] = useState<string[]>([]);
  return (
    <Screen>
      <Header title="Admin Dashboard" sub={`${academy.shortName} · sample data`} back />
      <View style={s.grid}>
        {adminStats.map(([label, value, icon], i) => (
          <Card key={label} style={s.stat}>
            <IconTile name={icon as IconName} index={i} />
            <Text style={s.statValue}>{value}</Text>
            <Text style={s.muted}>{label}</Text>
          </Card>
        ))}
      </View>

      <Text style={s.section}>Students</Text>
      {sampleStudents.map(([name, meta, subjects], i) => (
        <Card key={name}><View style={s.row}><IconTile name="students" index={i} /><View style={{ flex: 1 }}><Text style={s.h}>{name}</Text><Text style={s.muted}>{meta} · {subjects}</Text></View></View></Card>
      ))}

      <Text style={s.section}>Fees</Text>
      {feeRows.map(([name, amount, status], i) => (
        <Card key={name}><View style={s.row}><IconTile name="fees" index={i} /><View style={{ flex: 1 }}><Text style={s.h}>{name}</Text><Text style={s.muted}>{amount} · {status}</Text></View></View></Card>
      ))}

      <Text style={s.section}>Courses & programmes</Text>
      {programmes.map((p, i) => (
        <Card key={p.id}><View style={s.row}><IconTile name="courses" index={i} /><View style={{ flex: 1 }}><Text style={s.h}>{p.name}</Text><Text style={s.muted}>{p.detail} · {p.price}</Text></View></View></Card>
      ))}

      <Text style={s.section}>Staff</Text>
      {sampleStaff.map(([name, meta, load], i) => (
        <Card key={name}><View style={s.row}><IconTile name="staff" index={i} /><View style={{ flex: 1 }}><Text style={s.h}>{name}</Text><Text style={s.muted}>{meta} · {load}</Text></View></View></Card>
      ))}

      <Text style={s.section}>Notices</Text>
      {[...sent.map((t) => ['New notice', t] as const), ...notices].map(([t, b], i) => (
        <Card key={`${t}-${i}`}><View style={s.row}><IconTile name="announcement" index={i} /><View style={{ flex: 1 }}><Text style={s.h}>{t}</Text><Text style={s.muted}>{b}</Text></View></View></Card>
      ))}
      <Card>
        <Chip label="SEND NOTICE (SAMPLE)" />
        <TextInput style={s.input} placeholder="Type a notice for students & parents" value={notice} onChangeText={setNotice} multiline />
        <Btn label="Send Notice" gold onPress={() => { if (notice.trim()) { setSent((p) => [notice.trim(), ...p]); setNotice(''); } }} />
      </Card>
      <Btn label="Log out" onPress={() => router.replace('/')} />
    </Screen>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  stat: { width: '47%', gap: 8 },
  statValue: { fontSize: 26, fontWeight: '900', color: C.ink },
  section: { fontSize: 20, fontWeight: '900', color: C.ink, marginTop: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  h: { fontWeight: '900', color: C.ink, fontSize: 16 },
  muted: { color: C.muted, marginTop: 3, lineHeight: 20 },
  input: { backgroundColor: C.cream, borderWidth: 1, borderColor: C.line, borderRadius: 16, padding: 14, minHeight: 64, marginVertical: 12, fontSize: 15 },
});
