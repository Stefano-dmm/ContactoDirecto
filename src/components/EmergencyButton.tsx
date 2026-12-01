import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  onActivate: () => void;
};

/** Botón circular: un toque activa la emergencia */
export function EmergencyButton({ onActivate }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.ring}>
        <Pressable
          onPress={onActivate}
          style={({ pressed }) => [styles.btn, pressed && styles.btnActive]}
          accessibilityRole="button"
          accessibilityLabel="Activar emergencia"
        >
          <Text style={styles.text}>ACTIVAR{'\n'}EMERGENCIA</Text>
        </Pressable>
      </View>
      <Text style={styles.hint}>
        Un toque inicia la alerta. Se enviará tu ubicación y ficha médica.
      </Text>
    </View>
  );
}

const SIZE = 200;

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', marginVertical: 12 },
  ring: {
    width: SIZE + 16,
    height: SIZE + 16,
    borderRadius: (SIZE + 16) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(199, 42, 37, 0.12)',
  },
  btn: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: colors.emergency,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    elevation: 4,
    shadowColor: colors.emergency,
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  btnActive: { backgroundColor: '#A8211D', transform: [{ scale: 0.98 }] },
  text: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
    textAlign: 'center',
    lineHeight: 24,
  },
  hint: {
    marginTop: 14,
    textAlign: 'center',
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    maxWidth: 280,
  },
});
