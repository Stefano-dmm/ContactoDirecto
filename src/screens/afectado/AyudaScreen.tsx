import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const tips = [
  'Mantén pulsado el botón rojo 3 segundos para activar la emergencia.',
  'Usa «Usar voz» si no puedes escribir; describe el suceso con claridad.',
  'La Ficha de Riesgo viaja con la alerta (sangre, alergias, contactos).',
  'Si no hay internet, el sistema usa SMS de respaldo (Protocolo degradado).',
  'Los gestos están deshabilitados en este prototipo.',
];

export function AyudaScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Pressable onPress={() => navigation.goBack()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={colors.charcoal} />
          <Text style={styles.backText}>Volver</Text>
        </Pressable>
        <Text style={typography.title}>Ayuda rápida</Text>
        {tips.map((t) => (
          <View key={t} style={styles.card}>
            <Ionicons name="checkmark-circle" size={18} color={colors.available} />
            <Text style={styles.text}>{t}</Text>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: 20 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
  backText: { fontWeight: '600', color: colors.charcoal },
  card: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: { flex: 1, color: colors.charcoal, lineHeight: 20 },
});
