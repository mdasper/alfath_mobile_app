import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Btn, Header, PressScale, Screen } from '@/src/ui';
import { IconTile, type IconName } from '@/src/icons';
import { C } from '@/src/theme';

const ROLES = [
  { key: 'student', label: 'Student', icon: 'students', path: '/(tabs)/home' },
  { key: 'staff', label: 'Staff', icon: 'staff', path: '/staff' },
  { key: 'admin', label: 'Admin', icon: 'shield', path: '/admin' },
] as const;

export default function Login() {
  const [role, setRole] = useState<(typeof ROLES)[number]>(ROLES[0]);
  return (
    <Screen>
      <Header title="Welcome back" sub="Choose your role to continue (preview)" back />
      <View style={s.roles}>
        {ROLES.map((r, i) => {
          const active = role.key === r.key;
          return (
            <PressScale
              key={r.key}
              style={[s.role, active && s.roleActive]}
              onPress={() => setRole(r)}
              accessibilityLabel={`${r.label} login`}
              accessibilityState={{ selected: active }}
            >
              <IconTile name={r.icon as IconName} index={i} dark={active} size={52} />
              <Text style={[s.roleText, active && s.roleTextActive]}>{r.label}</Text>
            </PressScale>
          );
        })}
      </View>
      <View style={s.form}>
        <Text style={s.label}>Mobile number</Text>
        <TextInput style={s.input} placeholder="Enter mobile number" keyboardType="phone-pad" />
        <Text style={s.label}>Password</Text>
        <TextInput style={s.input} placeholder="Enter password" secureTextEntry />
        <Btn label={`Log in as ${role.label}`} gold onPress={() => router.replace(role.path as never)} />
        <Text style={s.note}>Demo login — any details will open the {role.label} preview with sample data.</Text>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  roles: { flexDirection: 'row', gap: 12 },
  role: { flex: 1, alignItems: 'center', gap: 10, backgroundColor: C.white, borderWidth: 1.5, borderColor: C.line, borderRadius: 22, paddingVertical: 16 },
  roleActive: { borderColor: C.gold, backgroundColor: C.goldSoft },
  roleText: { fontWeight: '800', color: C.muted },
  roleTextActive: { color: C.ink },
  form: { gap: 12, marginTop: 6 },
  label: { fontWeight: '700', color: C.ink },
  input: { backgroundColor: C.white, borderWidth: 1, borderColor: C.line, borderRadius: 16, padding: 16, fontSize: 16 },
  note: { color: C.muted, textAlign: 'center', lineHeight: 20 },
});
