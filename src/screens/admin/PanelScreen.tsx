import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export function PanelScreen() {
  const { alertas, setRole } = useApp();
  const activas = alertas.filter((a) => a.estado !== 'cerrada').length;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.top}>
          <Text style={styles.brand}>Administración</Text>
          <Pressable onPress={() => setRole(null)}>
            <Ionicons name="exit-outline" size={22} color={colors.muted} />
          </Pressable>
        </View>
        <Text style={typography.title}>Panel de supervisión</Text>
        <Text style={styles.lead}>
          Vista mock sin base de datos ni mapa global de recursos.
        </Text>

        <View style={styles.grid}>
          <Stat label="Alertas activas" value={String(activas)} />
          <Stat label="Brigadas" value="3" />
          <Stat label="Usuarios" value="128" />
          <Stat label="Protocolo B" value="ON" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Configuración</Text>
          <Text style={styles.item}>• Gestión de usuarios (mock)</Text>
          <Text style={styles.item}>• Monitoreo de operaciones</Text>
          <Text style={styles.item}>• Asignación de recursos (sin grafos)</Text>
          <Text style={styles.item}>• Protocolos y umbrales de respuesta</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: 20 },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  brand: { ...typography.subtitle, color: colors.institutional },
  lead: { color: colors.muted, marginTop: 6, marginBottom: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: { fontSize: 24, fontWeight: '800', color: colors.charcoal },
  statLabel: { color: colors.muted, marginTop: 4, fontSize: 12 },
  card: {
    marginTop: 16,
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: { fontWeight: '800', marginBottom: 10, color: colors.charcoal },
  item: { color: colors.muted, marginBottom: 6, lineHeight: 20 },
});
