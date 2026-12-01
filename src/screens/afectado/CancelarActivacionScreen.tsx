import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBanner } from '../../components/StatusBanner';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import { AfectadoStackParamList } from '../../navigation/types';

const SECONDS = 5;

/** Figma: 02 · Cancelar activación */
export function CancelarActivacionScreen() {
  const [left, setLeft] = useState(SECONDS);
  const sent = useRef(false);
  const { activarAlerta } = useApp();
  const navigation =
    useNavigation<NativeStackNavigationProp<AfectadoStackParamList>>();

  const enviar = async () => {
    if (sent.current) return;
    sent.current = true;
    await activarAlerta('voz', 'Alerta confirmada tras cuenta regresiva.');
    navigation.replace('Seguimiento');
  };

  const cancelar = () => {
    sent.current = true;
    navigation.goBack();
  };

  useEffect(() => {
    if (left <= 0) {
      enviar();
      return;
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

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

        <Text style={styles.title}>¿Fue por accidente?</Text>
        <Text style={styles.lead}>
          Tu alerta todavía no se ha enviado.
        </Text>

        <View style={styles.timerWrap}>
          <View style={styles.timer}>
            <Text style={styles.timerNum}>{left}</Text>
          </View>
          <Text style={styles.timerLabel}>segundos para cancelar</Text>
          <Text style={styles.timerHint}>
            Si termina el tiempo, se enviará tu ubicación y ficha médica a
            emergencias.
          </Text>
        </View>

        <Pressable style={styles.cancel} onPress={cancelar}>
          <Ionicons name="close" size={18} color={colors.white} />
          <Text style={styles.cancelText}>Cancelar activación</Text>
        </Pressable>

        <Pressable style={styles.sendNow} onPress={enviar}>
          <Text style={styles.sendNowText}>Enviar alerta ahora</Text>
        </Pressable>
      </View>
    </SafeAreaView>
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
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.charcoal,
    letterSpacing: -0.3,
  },
  lead: { fontSize: 16, color: colors.muted, marginTop: 6, marginBottom: 24 },
  timerWrap: { alignItems: 'center', marginBottom: 28 },
  timer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 6,
    borderColor: '#D4A017',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFBEB',
  },
  timerNum: {
    fontSize: 56,
    fontWeight: '800',
    color: colors.charcoal,
  },
  timerLabel: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: '700',
    color: colors.charcoal,
  },
  timerHint: {
    marginTop: 8,
    textAlign: 'center',
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    maxWidth: 300,
  },
  cancel: {
    backgroundColor: colors.charcoal,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  cancelText: { color: colors.white, fontWeight: '700', fontSize: 16 },
  sendNow: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.emergency,
    backgroundColor: colors.white,
  },
  sendNowText: { color: colors.emergency, fontWeight: '700', fontSize: 16 },
});
