import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { IconTile } from '@/src/icons';
import { Btn, Card, Header, Screen, SuccessCheck } from '@/src/ui';
import { assignments } from '@/src/data';
import { C } from '@/src/theme';

export default function Assignments() {
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  return (
    <Screen>
      <Header title="Assignments" sub="Homework and worksheets" back />
      {assignments.map(([title, subj, due, done]) => {
        const isDone = Boolean(done) || submitted[String(title)];
        return (
          <Card key={String(title)}>
            {submitted[String(title)] ? (
              <View style={{ gap: 10, alignItems: 'center' }}>
                <SuccessCheck size={56} />
                <Text style={s.hCenter}>{title}</Text>
                <Text style={s.subCenter}>Submitted successfully. Well done!</Text>
              </View>
            ) : (
              <>
                <IconTile name={isDone ? 'checked' : 'assignments'} size={48} dark={isDone} />
                <Text style={s.h}>{title}</Text>
                <Text style={s.sub}>{subj} · {due}</Text>
                {!isDone ? (
                  <View style={{ marginTop: 14 }}>
                    <Btn label="Submit homework" onPress={() => setSubmitted((prev) => ({ ...prev, [String(title)]: true }))} />
                  </View>
                ) : null}
              </>
            )}
          </Card>
        );
      })}
    </Screen>
  );
}

const s = StyleSheet.create({
  h: { fontWeight: '900', color: C.ink, fontSize: 17, marginTop: 10 },
  hCenter: { fontWeight: '900', color: C.ink, fontSize: 17, textAlign: 'center' },
  sub: { color: C.muted, marginTop: 4 },
  subCenter: { color: C.muted, textAlign: 'center' },
});
