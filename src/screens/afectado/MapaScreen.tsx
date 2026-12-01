import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export function MapaScreen() {
  const { alertaActiva } = useApp();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={typography.title}>Mapa</Text>
        <Text style={styles.lead}>
          Vista mock (sin motor de grafos). Muestra ubicación y ETA estimado.
        </Text>

        <View style={styles.map}>
          <Ionicons name="navigate" size={42} color={colors.institutional} />
          <Text style={styles.mapTitle}>Tu ubicación</Text>
          <Text style={styles.coords}>
            {alertaActiva
              ? `${alertaActiva.lat.toFixed(4)}, ${alertaActiva.lng.toFixed(4)}`
              : '10.4806, -66.9036'}
          </Text>
          <View style={styles.eta}>
            <Text style={styles.etaText}>
              ETA unidad: {alertaActiva?.etaMinutos ?? '—'} min
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: 20 },
  lead: { color: colors.muted, marginTop: 6, marginBottom: 16 },
  map: {
    flex: 1,
    backgroundColor: colors.blueSoft,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  mapTitle: { marginTop: 10, fontWeight: '700', color: colors.charcoal, fontSize: 18 },
  coords: { color: colors.muted, marginTop: 4 },
  eta: {
    marginTop: 18,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  etaText: { fontWeight: '700', color: colors.institutional },
});
