import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Btn, FadeInUp, PopIn } from '@/src/ui';
import { C } from '@/src/theme';

export default function Welcome() {
  return (
    <View style={s.page}>
      <FadeInUp index={0}>
        <Image
          source={require('../assets/welcome-hero.jpg')}
          style={s.hero}
          resizeMode="cover"
          accessibilityLabel="Student learning online one-to-one with Alfath"
        />
      </FadeInUp>

      <View style={s.body}>
        <FadeInUp index={1}>
          <View style={s.brandRow}>
            <PopIn>
              <View style={s.logoPlate}>
                <Image
                  source={require('../assets/logo.png')}
                  style={s.logoImg}
                  resizeMode="contain"
                  accessibilityLabel="Alfath Online Tutoring logo"
                />
              </View>
            </PopIn>
            <View style={{ flex: 1 }}>
              <Text style={s.brand}>Alfath Online Tutoring</Text>
              <Text style={s.brandSub}>Grade 4–12 · Free demo class</Text>
            </View>
          </View>
        </FadeInUp>

        <FadeInUp index={2}>
          <Text style={s.title}>Empowering Students Through Quality Education</Text>
        </FadeInUp>

        <FadeInUp index={3}>
          <Text style={s.sub}>Structured, personalised one-to-one online tutoring, from home.</Text>
        </FadeInUp>

        <FadeInUp index={4}>
          <Btn label="Get Started" gold onPress={() => router.push('/login')} />
        </FadeInUp>

        <FadeInUp index={5}>
          <Pressable onPress={() => router.push('/login')} accessibilityLabel="Log in" style={s.loginBtn}>
            <Text style={s.loginText}>Already have an account? <Text style={s.loginStrong}>Log in</Text></Text>
          </Pressable>
        </FadeInUp>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.cream },
  hero: { width: '100%', height: '46%', minHeight: 320, borderBottomLeftRadius: 36, borderBottomRightRadius: 36 },
  body: { flex: 1, paddingHorizontal: 26, paddingTop: 22, paddingBottom: 28, gap: 16, justifyContent: 'center' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  logoPlate: { width: 64, height: 64, borderRadius: 18, backgroundColor: C.white, borderWidth: 1.5, borderColor: C.gold, padding: 6, alignItems: 'center', justifyContent: 'center' },
  logoImg: { width: '100%', height: '100%' },
  brand: { color: C.ink, fontSize: 19, fontWeight: '900' },
  brandSub: { color: C.goldDark, fontWeight: '700', marginTop: 3 },
  title: { color: C.brown, fontSize: 32, lineHeight: 39, fontWeight: '900' },
  sub: { color: C.muted, fontSize: 16, lineHeight: 23 },
  loginBtn: { alignItems: 'center', paddingVertical: 6 },
  loginText: { color: C.muted, fontSize: 15 },
  loginStrong: { color: C.goldDark, fontWeight: '900' },
});
