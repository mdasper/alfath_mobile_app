import { Linking, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Btn, Card, Header, PopIn, Screen } from '@/src/ui';
import { academy, student } from '@/src/data';
import { C } from '@/src/theme';

export default function Profile() {
  return (
    <Screen>
      <Header title="Profile" />
      <PopIn><View style={s.avatar}><Text style={s.initials}>AR</Text></View></PopIn>
      <Text style={s.name}>{student.name}</Text>
      <Text style={s.sub}>{student.className} · {student.board} · sample student</Text>
      <Card>
        <Text style={s.item}>About Alfath</Text>
        <Text style={s.body}>{academy.name}</Text>
        <Text style={s.body}>{academy.tagline}</Text>
        <Text style={s.body}>{academy.approach}</Text>
        <Text style={s.body}>{academy.grades} · {academy.boards.join(' · ')}</Text>
        <Text style={s.body}>Subjects: {academy.subjects.join(', ')}</Text>
        <Text style={s.body}>Languages: {academy.languages.join(', ')}</Text>
      </Card>
      <Card onPress={() => Linking.openURL(academy.whatsappHref)}>
        <Text style={s.item}>WhatsApp Alfath</Text>
        <Text style={s.body}>{academy.phone} · Book a free demo class</Text>
      </Card>
      <Card onPress={() => Linking.openURL(academy.phoneHref)}>
        <Text style={s.item}>Call Alfath</Text>
        <Text style={s.body}>{academy.phone}</Text>
      </Card>
      <Card onPress={() => Linking.openURL(academy.emailHref)}>
        <Text style={s.item}>Email Alfath</Text>
        <Text style={s.body}>{academy.email}</Text>
      </Card>
      {['Parent details', 'Notifications', 'Help & support'].map((x) => (
        <Card key={x}><Text style={s.item}>{x}</Text></Card>
      ))}
      <Btn label="Log out" onPress={() => router.replace('/')} />
    </Screen>
  );
}

const s = StyleSheet.create({
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: C.emerald, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  initials: { color: C.white, fontSize: 32, fontWeight: '900' },
  name: { textAlign: 'center', fontSize: 24, fontWeight: '900', color: C.ink },
  sub: { textAlign: 'center', color: C.muted },
  item: { fontWeight: '800', color: C.ink },
  body: { color: C.muted, marginTop: 6, lineHeight: 20 },
});
