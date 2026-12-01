import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { RescatistaStackParamList } from '../../navigation/types';

export function BandejaScreen() {
  const { alertas, setRole, serverOk, serverInfo } = useApp();
  const navigation =
    useNavigation<NativeStackNavigationProp<RescatistaStackParamList>>();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>Rescatista</Text>
          <Text style={typography.title}>Bandeja de alertas</Text>
          <Text style={styles.serverHint}>
            {serverOk ? `En vivo · ${alertas.length} alerta(s)` : serverInfo}
          </Text>
        </View>
        <Pressable onPress={() => setRole(null)}>
          <Ionicons name="exit-outline" size={22} color={colors.muted} />
        </Pressable>
      </View>

      <FlatList
        data={alertas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, gap: 12, flexGrow: 1 }}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Esperando alertas de ayuda en la red…
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate('Detalle', { id: item.id })}
          >
            <View style={styles.row}>
              <Text style={styles.id}>{item.id}</Text>
              <Text
                style={[
                  styles.badge,
                  item.urgencia === 'alta' && styles.badgeHigh,
                ]}
              >
                {item.urgencia.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.title}>{item.titulo}</Text>
            <Text style={styles.desc} numberOfLines={2}>
              {item.descripcion}
            </Text>
            <Text style={styles.meta}>
              Estado: {item.estado} · ETA {item.etaMinutos} min
            </Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  brand: { ...typography.subtitle, color: colors.available, marginBottom: 4 },
  serverHint: { color: colors.muted, fontSize: 12, marginTop: 4, fontWeight: '600' },
  empty: {
    textAlign: 'center',
    color: colors.muted,
    marginTop: 40,
    fontSize: 15,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  id: { fontWeight: '700', color: colors.institutional },
  badge: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.warning,
    backgroundColor: colors.warningBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeHigh: { color: colors.emergency, backgroundColor: colors.dangerBg },
  title: { fontSize: 16, fontWeight: '700', color: colors.charcoal },
  desc: { color: colors.muted, marginTop: 4, lineHeight: 19 },
  meta: { marginTop: 10, fontSize: 12, color: colors.muted, fontWeight: '600' },
});
