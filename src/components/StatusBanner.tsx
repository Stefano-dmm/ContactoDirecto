import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

/** Banner del Figma: Sistema disponible · 5G · GPS */
export function StatusBanner() {
  const { online, gpsOk, setOnline, setGpsOk } = useApp();
  const ok = online && gpsOk;

  return (
    <View style={[styles.wrap, ok ? styles.ok : styles.fail]}>
      <View style={styles.top}>
        <View style={styles.row}>
          <View style={[styles.dot, !ok && styles.dotWarn]} />
          <Text style={styles.title}>
            {ok ? 'Sistema disponible' : 'Conectividad limitada'}
          </Text>
        </View>
        <Text style={styles.badge}>{ok ? '5G · GPS' : 'SMS · GPS'}</Text>
      </View>
      <Text style={styles.sub}>
        {ok
          ? 'GPS activo · Precisión alta (5 m)'
          : !online
            ? 'Sin conexión a internet. La alerta se enviará mediante SMS de respaldo.'
            : 'GPS no disponible. Se usará la última ubicación conocida.'}
      </Text>
      {!ok ? (
        <Pressable
          style={styles.retry}
          onPress={() => {
            setOnline(true);
            setGpsOk(true);
          }}
        >
          <Text style={styles.retryText}>Reintentar conexión</Text>
        </Pressable>
      ) : (
        <Pressable onLongPress={() => setOnline(false)} hitSlop={8}>
          <Text style={styles.sim}>Mantén para simular fallo</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
  },
  ok: { backgroundColor: colors.availableBg, borderWidth: 1, borderColor: '#A7F3D0' },
  fail: { backgroundColor: colors.warningBg, borderWidth: 1, borderColor: '#FCD34D' },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.available,
  },
  dotWarn: { backgroundColor: colors.warning },
  title: {
    fontWeight: '700',
    fontSize: 15,
    color: colors.charcoal,
  },
  badge: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.available,
  },
  sub: {
    marginTop: 6,
    fontSize: 13,
    color: colors.muted,
  },
  retry: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  retryText: { color: colors.charcoal, fontWeight: '700', fontSize: 13 },
  sim: { marginTop: 8, fontSize: 11, color: colors.muted },
});
