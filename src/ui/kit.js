// READY-MADE: styled building blocks. Use these in your screens.
import React from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useApp } from './theme';

// <Screen> ... </Screen>  wraps every page
export function Screen({ children }) {
  const { colors } = useApp();
  return (
    <SafeAreaView style={[s.flex, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">{children}</ScrollView>
    </SafeAreaView>
  );
}

// <Header title="Home" onMenu={fn} />  or  <Header title="Detail" onBack={fn} />
export function Header({ title, onMenu, onBack }) {
  const { colors } = useApp();
  return (
    <View style={s.header}>
      {onBack
        ? <IconButton name="arrow-left" label="Back" onPress={onBack} />
        : <View style={[s.logo, { backgroundColor: colors.accent }]}><MaterialCommunityIcons name="meditation" size={26} color={colors.onAccent} accessibilityLabel="App logo" /></View>}
      <Text style={[s.headerText, { color: colors.text }]}>{title}</Text>
      {onMenu ? <IconButton name="cog-outline" label="Settings menu" onPress={onMenu} /> : null}
    </View>
  );
}

// <IconButton name="heart-outline" label="Favourite" onPress={fn} />
export function IconButton({ name, label, onPress }) {
  const { colors } = useApp();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={s.icon}>
      <MaterialCommunityIcons name={name} size={26} color={colors.accent} />
    </Pressable>
  );
}

export function Title({ children }) {
  const { colors } = useApp();
  return <Text style={[s.title, { color: colors.text }]}>{children}</Text>;
}

export function Body({ children }) {
  const { colors } = useApp();
  return <Text style={[s.body, { color: colors.soft }]}>{children}</Text>;
}

// <Field label="Email" value={email} onChangeText={setEmail} />   add  secret  for passwords
export function Field({ label, value, onChangeText, secret }) {
  const { colors } = useApp();
  return (
    <View style={s.field}>
      <Text style={[s.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label} value={value} onChangeText={onChangeText} secureTextEntry={!!secret} autoCapitalize="none"
        style={[s.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.line }]}
      />
    </View>
  );
}

// <Button label="Save" onPress={fn} />
export function Button({ label, onPress }) {
  const { colors } = useApp();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={[s.button, { backgroundColor: colors.accent }]}>
      <Text style={[s.buttonText, { color: colors.onAccent }]}>{label}</Text>
    </Pressable>
  );
}

// <LinkText label="Log in" onPress={fn} />
export function LinkText({ label, onPress }) {
  const { colors } = useApp();
  return <Pressable onPress={onPress} accessibilityRole="link" style={s.link}><Text style={[s.linkText, { color: colors.accent }]}>{label}</Text></Pressable>;
}

// <ErrorText>{error}</ErrorText>  shows nothing when error is empty
export function ErrorText({ children }) {
  const { colors } = useApp();
  return children ? <Text accessibilityRole="alert" style={[s.error, { color: colors.error }]}>{children}</Text> : null;
}

// <Card title="..." subtitle="..." onPress={fn} />  onPress is optional
export function Card({ title, subtitle, onPress }) {
  const { colors } = useApp();
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined} style={[s.card, { backgroundColor: colors.card, borderColor: colors.line }]}>
      <View style={s.flex}>
        <Text style={[s.cardTitle, { color: colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[s.body, { color: colors.soft }]}>{subtitle}</Text> : null}
      </View>
      {onPress ? <MaterialCommunityIcons name="chevron-right" size={24} color={colors.soft} /> : null}
    </Pressable>
  );
}

// <ToggleRow label="Dark mode" value={dark} onChange={fn} />
export function ToggleRow({ label, value, onChange }) {
  const { colors } = useApp();
  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.line }]}>
      <Text style={[s.cardTitle, s.flex, { color: colors.text }]}>{label}</Text>
      <Switch accessibilityLabel={label} value={!!value} onValueChange={onChange} trackColor={{ true: colors.accent, false: colors.line }} />
    </View>
  );
}

export function Loading() {
  return <View style={s.loading}><ActivityIndicator size="large" /></View>;
}

const s = StyleSheet.create({
  flex: { flex: 1 },
  page: { padding: 20, paddingBottom: 48, width: '100%', maxWidth: 520, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  headerText: { flex: 1, fontSize: 22, fontWeight: '700' },
  logo: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 8 },
  body: { fontSize: 16, lineHeight: 23, marginBottom: 4 },
  field: { marginBottom: 14 },
  label: { fontSize: 15, fontWeight: '600', marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 16 },
  button: { borderRadius: 10, padding: 14, alignItems: 'center', marginVertical: 10 },
  buttonText: { fontSize: 16, fontWeight: '700' },
  link: { padding: 12, alignItems: 'center' },
  linkText: { fontSize: 16, fontWeight: '600' },
  error: { fontSize: 15, marginBottom: 8 },
  card: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTitle: { fontSize: 17, fontWeight: '600', marginBottom: 2 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
