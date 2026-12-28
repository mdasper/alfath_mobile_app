import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Btn, Card, Chip, Header, HeroGlow, Screen, SuccessCheck } from '@/src/ui';
import { C } from '@/src/theme';

export default function Fees() {
  const [paid, setPaid] = useState(false);
  return (
    <Screen>
      <Header title="Fees" sub="Sample fee details" back />
      <Card style={s.hero}>
        <HeroGlow />
        {paid ? (
          <View style={{ gap: 12, alignItems: 'center' }}>
            <SuccessCheck size={72} />
            <Text style={s.paidTitle}>Fees paid successfully</Text>
            <Text style={s.heroSub}>December · ₹4,500 · Receipt ready</Text>
          </View>
        ) : (
          <>
            <Chip label="DECEMBER" />
            <Text style={s.amount}>₹4,500</Text>
            <Text style={s.heroSub}>Monthly tuition fee · Due 10 Dec</Text>
          </>
        )}
      </Card>
      <Card>
        <Text style={s.h}>November</Text>
        <Text style={s.paid}>Paid · Receipt available</Text>
      </Card>
      <Card>
        <Text style={s.h}>October</Text>
        <Text style={s.paid}>Paid · Receipt available</Text>
      </Card>
      {!paid ? <Btn label="Pay Fees" gold onPress={() => setPaid(true)} /> : null}
    </Screen>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: C.deep, gap: 10 },
  amount: { color: C.white, fontSize: 40, fontWeight: '900' },
  paidTitle: { color: C.white, fontSize: 21, fontWeight: '900', textAlign: 'center' },
  heroSub: { color: '#d1fae5', textAlign: 'center' },
  h: { fontWeight: '900', color: C.ink },
  paid: { color: C.emerald, marginTop: 5, fontWeight: '700' },
});
