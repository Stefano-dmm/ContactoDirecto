import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { AfectadoStackParamList } from '../../navigation/types';

export function VozScreen() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const navigation =
    useNavigation<NativeStackNavigationProp<AfectadoStackParamList>>();

  const simular = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      setTranscript(
        'Hubo un accidente. Estoy consciente pero no puedo levantarme. Necesito ayuda médica.'
      );
    }, 1400);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Pressable onPress={() => navigation.goBack()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={colors.charcoal} />
          <Text style={styles.backText}>Volver</Text>
        </Pressable>

        <Text style={typography.title}>Usar voz</Text>
        <Text style={styles.lead}>
          Mock de transcripción. En producción se clasificaría la urgencia en
          tiempo real.
        </Text>

        <Pressable
          style={[styles.mic, listening && styles.micActive]}
          onPress={simular}
        >
          <Ionicons name="mic" size={36} color={colors.white} />
          <Text style={styles.micText}>
            {listening ? 'Escuchando…' : 'Toca para dictar'}
          </Text>
        </Pressable>

        <Text style={typography.subtitle}>Transcripción</Text>
        <TextInput
          style={styles.input}
          multiline
          value={transcript}
          onChangeText={setTranscript}
          placeholder="El texto aparecerá aquí…"
          placeholderTextColor={colors.muted}
        />

        <Pressable
          style={[styles.send, !transcript && styles.sendDisabled]}
          disabled={!transcript}
          onPress={() => {
            navigation.replace('Cancelar');
          }}
        >
          <Text style={styles.sendText}>Enviar alerta con esta descripción</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: 20 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
  backText: { color: colors.charcoal, fontWeight: '600' },
  lead: { ...typography.body, color: colors.muted, marginVertical: 10 },
  mic: {
    alignSelf: 'center',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.institutional,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  micActive: { backgroundColor: colors.emergency },
  micText: { color: colors.white, marginTop: 8, fontWeight: '700', fontSize: 12 },
  input: {
    marginTop: 10,
    minHeight: 110,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    textAlignVertical: 'top',
    color: colors.charcoal,
    fontSize: 15,
  },
  send: {
    marginTop: 16,
    backgroundColor: colors.emergency,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  sendDisabled: { opacity: 0.4 },
  sendText: { color: colors.white, fontWeight: '700' },
});
