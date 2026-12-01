import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getApiHost, isHostedWeb, setApiHost } from '../api/client';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { UserRole } from '../types';

const roles: {
  id: UserRole;
  title: string;
  desc: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
}[] = [
  {
    id: 'afectado',
    title: 'Afectado',
    desc: 'Activar SOS, ficha de riesgo y seguimiento',
    icon: 'alert-circle',
    tint: colors.emergency,
  },
  {
    id: 'rescatista',
    title: 'Rescatista',
    desc: 'Bandeja de alertas y canal directo',
    icon: 'medkit',
    tint: colors.available,
  },
  {
    id: 'admin',
    title: 'Administrador',
    desc: 'Supervisión y configuración (mock)',
    icon: 'settings',
    tint: colors.institutional,
  },
];

export function RoleSelectScreen() {
  const { setRole, serverOk, serverInfo } = useApp();
  const [host, setHost] = useState(getApiHost());
  const hosted = isHostedWeb();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.brand}>CONTACTO DIRECTO</Text>
        <Text style={typography.title}>Elige tu perfil</Text>
        <Text style={styles.lead}>
          {hosted
            ? 'Prototipo IHC · alertas sincronizadas vía API'
            : 'Prototipo IHC · alertas compartidas por red local'}
        </Text>
        <View style={[styles.server, serverOk ? styles.serverOk : styles.serverBad]}>
          <Text style={styles.serverText}>{serverInfo}</Text>
        </View>
        {!hosted ? (
          <>
            <Text style={styles.hostLabel}>IP del servidor (tu PC)</Text>
            <View style={styles.hostRow}>
              <TextInput
                style={styles.hostInput}
                value={host}
                onChangeText={setHost}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="10.77.22.113"
                placeholderTextColor={colors.muted}
              />
              <Pressable
                style={styles.hostBtn}
                onPress={() => setApiHost(host)}
              >
                <Text style={styles.hostBtnText}>Usar</Text>
              </Pressable>
            </View>
          </>
        ) : null}

        {roles.map((r) => (
          <Pressable
            key={r.id}
            style={styles.card}
            onPress={() => setRole(r.id)}
          >
            <View style={[styles.iconWrap, { backgroundColor: r.tint }]}>
              <Ionicons name={r.icon} size={22} color={colors.white} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{r.title}</Text>
              <Text style={styles.cardDesc}>{r.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  brand: {
    ...typography.subtitle,
    color: colors.institutional,
    marginBottom: 8,
  },
  lead: { ...typography.caption, marginBottom: 12, marginTop: 6 },
  server: {
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
  },
  serverOk: { backgroundColor: colors.availableBg },
  serverBad: { backgroundColor: colors.dangerBg },
  serverText: { fontSize: 12, color: colors.charcoal, fontWeight: '600' },
  hostLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.muted,
    marginBottom: 6,
  },
  hostRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  hostInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.charcoal,
  },
  hostBtn: {
    backgroundColor: colors.institutional,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  hostBtnText: { color: colors.white, fontWeight: '700' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { fontSize: 17, fontWeight: '700', color: colors.charcoal },
  cardDesc: { fontSize: 13, color: colors.muted, marginTop: 2 },
});
