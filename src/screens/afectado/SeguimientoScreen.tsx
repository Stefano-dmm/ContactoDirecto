import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBanner } from '../../components/StatusBanner';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import { AfectadoStackParamList } from '../../navigation/types';

/** Figma: 03 · Seguimiento de alerta */
export function SeguimientoScreen() {
  const { alertaActiva, actualizarEstado } = useApp();
  const navigation =
    useNavigation<NativeStackNavigationProp<AfectadoStackParamList>>();

  if (!alertaActiva) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.title}>Sin alerta activa</Text>
          <Pressable style={styles.primary} onPress={() => navigation.navigate('Tabs')}>
            <Text style={styles.primaryText}>Volver al inicio</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Ionicons name="add" size={18} color={colors.white} />
          </View>
          <Text style={styles.brand}>contacto directo</Text>
        </View>

        <StatusBanner />

        <View style={styles.sentBadge}>
          <Ionicons name="checkmark-circle" size={20} color={colors.available} />
          <Text style={styles.sentText}>Alerta enviada</Text>
        </View>

        <Text style={styles.title}>Estamos gestionando tu ayuda</Text>
        <Text style={styles.lead}>
          ID {alertaActiva.id} · ETA aprox. {alertaActiva.etaMinutos} min
        </Text>

        <View style={styles.checklist}>
          <Check ok label="Ubicación compartida" />
          <Check ok label="Ficha médica enviada" />
          <Check ok={false} label="Esperando confirmación del rescatista" />
        </View>

        <Pressable
          style={styles.primary}
          onPress={() => Linking.openURL('tel:911')}
        >
          <Ionicons name="call" size={18} color={colors.white} />
          <Text style={styles.primaryText}>Llamar a emergencias</Text>
        </Pressable>

        <Pressable
          style={styles.secondary}
          onPress={() => {
            actualizarEstado(alertaActiva.id, 'en_chat');
            navigation.navigate('Chat');
          }}
        >
          <Ionicons name="chatbubbles" size={18} color={colors.institutional} />
          <Text style={styles.secondaryText}>Abrir chat con rescatista</Text>
        </Pressable>

        <Pressable
          style={styles.outline}
          onPress={() => {
            actualizarEstado(alertaActiva.id, 'cerrada');
            navigation.navigate('Tabs');
          }}
        >
          <Text style={styles.outlineText}>Solicitar cancelación</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function Check({ ok, label }: { ok: boolean; label: string }) {
  return (
    <View style={styles.checkRow}>
      <Ionicons
        name={ok ? 'checkmark-circle' : 'time-outline'}
        size={20}
        color={ok ? colors.available : colors.warning}
      />
      <Text style={styles.checkLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: { flex: 1, padding: 20 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  logo: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.charcoal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: { fontSize: 16, fontWeight: '700', color: colors.charcoal },
  sentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: colors.availableBg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 12,
  },
  sentText: { color: colors.available, fontWeight: '700', fontSize: 13 },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.charcoal,
    letterSpacing: -0.3,
  },
  lead: { color: colors.muted, marginTop: 6, marginBottom: 18, fontSize: 15 },
  checklist: {
    backgroundColor: colors.background,
    borderRadius: 14,
    padding: 14,
    gap: 12,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  checkLabel: { color: colors.charcoal, fontWeight: '600', fontSize: 15 },
  primary: {
    backgroundColor: colors.charcoal,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  primaryText: { color: colors.white, fontWeight: '700', fontSize: 16 },
  secondary: {
    backgroundColor: colors.blueSoft,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  secondaryText: { color: colors.institutional, fontWeight: '700', fontSize: 15 },
  outline: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.emergency,
  },
  outlineText: { color: colors.emergency, fontWeight: '700', fontSize: 16 },
});
