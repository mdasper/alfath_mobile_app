import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Mic, MicOff, Video, VideoOff } from 'lucide-react-native';
import { Btn, Card, Header, HeroGlow, PressScale, PulseDot, Screen, SuccessCheck } from '@/src/ui';
import { C } from '@/src/theme';

export default function Live() {
  const [joined, setJoined] = useState(false);
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(true);
  return (
    <Screen>
      <Header title="Live Class" sub="Mathematics · Algebra" />
      <View style={s.stage}>
        <HeroGlow />
        {joined ? (
          <>
            <SuccessCheck size={72} />
            <Text style={s.stageText}>You joined the class</Text>
            <Text style={s.stageSub}>Your tutor is teaching Maths · Algebra · Chapter 4 (sample class)</Text>
            <View style={s.liveRow}>
              <PulseDot />
              <Text style={s.liveText}>LIVE now</Text>
            </View>
          </>
        ) : (
          <>
            <View style={s.pulseWrap}>
              <PulseDot size={16} />
            </View>
            <Video size={54} color={C.gold} />
            <Text style={s.stageText}>Class starts at 5:00 PM</Text>
            <Text style={s.stageSub}>Your tutor will join shortly</Text>
          </>
        )}
      </View>
      <Card>
        <Text style={s.h}>Before you join</Text>
        <Text style={s.sub}>Keep your notebook ready. Camera and microphone can be controlled in class.</Text>
      </Card>
      <Btn label={joined ? 'Leave Class' : 'Join Class'} gold={!joined} onPress={() => setJoined((j) => !j)} />
      <View style={s.controls}>
        <PressScale style={[s.control, !mic && s.controlOff]} onPress={() => setMic((m) => !m)} accessibilityLabel="Toggle microphone">
          {mic ? <Mic color={C.emerald} /> : <MicOff color={C.white} />}
        </PressScale>
        <PressScale style={[s.control, !cam && s.controlOff]} onPress={() => setCam((c) => !c)} accessibilityLabel="Toggle camera">
          {cam ? <Video color={C.emerald} /> : <VideoOff color={C.white} />}
        </PressScale>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  stage: { backgroundColor: C.deep, borderRadius: 26, padding: 34, alignItems: 'center', gap: 10, overflow: 'hidden' },
  pulseWrap: { alignSelf: 'flex-end' },
  stageText: { color: C.white, fontSize: 22, fontWeight: '900', textAlign: 'center' },
  stageSub: { color: '#F7E8CC', textAlign: 'center' },
  liveRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  liveText: { color: '#F2C063', fontWeight: '900', letterSpacing: 1 },
  h: { fontWeight: '900', color: C.ink, fontSize: 18 },
  sub: { color: C.muted, marginTop: 6, lineHeight: 21 },
  controls: { flexDirection: 'row', justifyContent: 'center', gap: 20 },
  control: { width: 58, height: 58, borderRadius: 29, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.line },
  controlOff: { backgroundColor: C.red, borderColor: C.red },
});
