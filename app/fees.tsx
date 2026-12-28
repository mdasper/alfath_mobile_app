import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { Btn, Card, Chip, Header, HeroGlow, Screen, SuccessCheck } from '@/src/ui';
import { academy, programmes } from '@/src/data';
import { C } from '@/src/theme';

export default function Fees() {
  const [enquired, setEnquired] = useState(false);
  return (
    <Screen>
      <Header title="Fees" sub="Real programme fees from alfathonlinetutorings.in" back />
      <Card style={s.hero}>
        <HeroGlow />
        {enquired ? (
          <View style={{ gap: 12, alignItems: 'center' }}>
            <SuccessCheck size={72} />
            <Text style={s.paidTitle}>Free demo enquiry ready</Text>
            <Text style={s.heroSub}>Message Alfath on WhatsApp to confirm your free demo class.</Text>
          </View>
        ) : (
          <>
            <Chip label="FREE DEMO CLASS" />
            <Text style={s.amount}>Start free</Text>
            <Text style={s.heroSub}>{academy.grades} · {academy.boards.join(' · ')}</Text>
          </>
        )}
      </Card>
      {programmes.map((p) => (
        <Card key={p.id}>
          <Text style={s.h}>{p.name}</Text>
          <Text style={s.sub}>{p.detail}</Text>
          <Text style={s.price}>{p.price}</Text>
        </Card>
      ))}
      <Card>
        <Text style={s.h}>Grade 4–12 tuition fees</Text>
        <Text style={s.sub}>Structured, personalised one-to-one tutoring. Fee depends on grade, board and subjects — confirm on WhatsApp.</Text>
      </Card>
      <Btn label="Book Free Demo on WhatsApp" gold onPress={() => { setEnquired(true); Linking.openURL(academy.whatsappHref); }} />
      <Btn label={`Call ${academy.phone}`} onPress={() => Linking.openURL(academy.phoneHref)} />
      <Btn label={academy.email} onPress={() => Linking.openURL(academy.emailHref)} />
    </Screen>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: C.deep, gap: 10 },
  amount: { color: C.white, fontSize: 40, fontWeight: '900' },
  paidTitle: { color: C.white, fontSize: 21, fontWeight: '900', textAlign: 'center' },
  heroSub: { color: '#F7E8CC', textAlign: 'center', lineHeight: 21 },
  h: { fontWeight: '900', color: C.ink, fontSize: 17 },
  sub: { color: C.muted, marginTop: 5, lineHeight: 20 },
  price: { color: C.emerald, marginTop: 8, fontWeight: '900', fontSize: 18 },
});
