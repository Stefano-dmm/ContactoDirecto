import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { EmergencyButton } from '../../components/EmergencyButton';
import { StatusBanner } from '../../components/StatusBanner';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import { AfectadoStackParamList } from '../../navigation/types';

/** Figma: 01 · Inicio seguro */
export function HomeSosScreen() {
  const { setRole } = useApp();
  const navigation =
    useNavigation<NativeStackNavigationProp<AfectadoStackParamList>>();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Ionicons name="add" size={18} color={colors.white} />
            </View>
            <Text style={styles.brand}>contacto directo</Text>
          </View>
          <Pressable onPress={() => setRole(null)} hitSlop={10}>
            <Ionicons name="exit-outline" size={22} color={colors.muted} />
          </Pressable>
        </View>

        <StatusBanner />

        <Text style={styles.title}>¿Necesitas ayuda?</Text>
        <Text style={styles.lead}>Estoy aquí para ayudarte.</Text>

        <EmergencyButton onActivate={() => navigation.navigate('Cancelar')} />

        <Text style={styles.section}>Otras formas de pedir ayuda</Text>
        <Pressable
          style={styles.option}
          onPress={() => navigation.navigate('Voz')}
        >
          <View style={styles.optionIcon}>
            <Ionicons name="mic" size={20} color={colors.white} />
          </View>
          <Text style={styles.optionTitle}>Usar voz</Text>
          <Text style={styles.optionDesc}>Describe el suceso en voz alta</Text>
        </Pressable>

        <Pressable style={styles.help} onPress={() => navigation.navigate('Ayuda')}>
          <Ionicons name="information-circle" size={18} color={colors.institutional} />
          <Text style={styles.helpText}>Ayuda / tutorial rápido</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { padding: 20, paddingBottom: 28 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logo: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.charcoal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.charcoal,
    letterSpacing: -0.2,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.charcoal,
    letterSpacing: -0.4,
  },
  lead: {
    fontSize: 16,
    color: colors.muted,
    marginTop: 4,
    marginBottom: 8,
  },
  section: {
    marginTop: 22,
    marginBottom: 12,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  option: {
    backgroundColor: colors.institutional,
    borderRadius: 16,
    padding: 14,
    minHeight: 100,
  },
  optionIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTitle: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 15,
    marginTop: 12,
  },
  optionDesc: {
    color: colors.white,
    opacity: 0.9,
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },
  help: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  helpText: { color: colors.institutional, fontWeight: '700', fontSize: 14 },
});
