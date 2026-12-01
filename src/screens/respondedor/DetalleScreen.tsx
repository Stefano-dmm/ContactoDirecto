import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { RescatistaStackParamList } from '../../navigation/types';

export function DetalleScreen() {
  const route = useRoute<RouteProp<RescatistaStackParamList, 'Detalle'>>();
  const navigation =
    useNavigation<NativeStackNavigationProp<RescatistaStackParamList>>();
  const { alertas, aceptarAlerta, actualizarEstado } = useApp();
  const alerta = alertas.find((a) => a.id === route.params.id);

  if (!alerta) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ padding: 20 }}>Alerta no encontrada</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => navigation.goBack()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={colors.charcoal} />
          <Text style={styles.backText}>Bandeja</Text>
        </Pressable>

        <Text style={typography.title}>{alerta.titulo}</Text>
        <Text style={styles.lead}>{alerta.descripcion}</Text>

        <View style={styles.card}>
          <Text style={styles.section}>Ficha médica</Text>
          <Text style={styles.line}>Nombre: {alerta.ficha.nombre}</Text>
          <Text style={styles.line}>Sangre: {alerta.ficha.tipoSangre}</Text>
          <Text style={styles.line}>
            Alergias: {alerta.ficha.alergias.join(', ') || 'Ninguna'}
          </Text>
          <Text style={styles.line}>
            Medicamentos: {alerta.ficha.medicamentos.join(', ')}
          </Text>
          <Text style={styles.line}>GPS: {alerta.lat}, {alerta.lng}</Text>
        </View>

        <Pressable
          style={styles.primary}
          onPress={() => {
            aceptarAlerta(alerta.id);
            actualizarEstado(alerta.id, 'en_camino');
          }}
        >
          <Text style={styles.primaryText}>Aceptar incidente</Text>
        </Pressable>

        <Pressable
          style={styles.secondary}
          onPress={() => navigation.navigate('Canal', { id: alerta.id })}
        >
          <Text style={styles.secondaryText}>Abrir canal directo</Text>
        </Pressable>

        <Pressable
          style={styles.ghost}
          onPress={() => actualizarEstado(alerta.id, 'cerrada')}
        >
          <Text style={styles.ghostText}>Cerrar caso</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 14 },
  backText: { fontWeight: '600', color: colors.charcoal },
  lead: { color: colors.muted, marginTop: 8, marginBottom: 16, lineHeight: 21 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  section: { fontWeight: '800', color: colors.charcoal, marginBottom: 8 },
  line: { color: colors.muted, marginBottom: 4, lineHeight: 20 },
  primary: {
    backgroundColor: colors.available,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryText: { color: colors.white, fontWeight: '700' },
  secondary: {
    backgroundColor: colors.institutional,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryText: { color: colors.white, fontWeight: '700' },
  ghost: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: colors.dangerBg,
  },
  ghostText: { color: colors.emergency, fontWeight: '700' },
});
