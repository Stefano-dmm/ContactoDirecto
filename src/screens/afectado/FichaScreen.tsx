import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export function FichaScreen() {
  const { ficha, setFicha } = useApp();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.title}>Ficha de Riesgo</Text>
        <Text style={styles.lead}>
          Perfil médico que viaja con cada alerta. Editable en este prototipo
          (sin base de datos).
        </Text>

        <Field
          label="Nombre"
          value={ficha.nombre}
          onChange={(nombre) => setFicha({ ...ficha, nombre })}
        />
        <Field
          label="Tipo de sangre"
          value={ficha.tipoSangre}
          onChange={(tipoSangre) => setFicha({ ...ficha, tipoSangre })}
        />
        <Field
          label="Alergias (separadas por coma)"
          value={ficha.alergias.join(', ')}
          onChange={(v) =>
            setFicha({
              ...ficha,
              alergias: v.split(',').map((s) => s.trim()).filter(Boolean),
            })
          }
        />
        <Field
          label="Medicamentos"
          value={ficha.medicamentos.join(', ')}
          onChange={(v) =>
            setFicha({
              ...ficha,
              medicamentos: v.split(',').map((s) => s.trim()).filter(Boolean),
            })
          }
        />
        <Field
          label="Notas"
          value={ficha.notas || ''}
          onChange={(notas) => setFicha({ ...ficha, notas })}
          multiline
        />

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Contactos de emergencia</Text>
          {ficha.contactos.map((c) => (
            <Text key={c.telefono} style={styles.contact}>
              {c.nombre}: {c.telefono}
            </Text>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multiline]}
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        placeholderTextColor={colors.muted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
  lead: { color: colors.muted, marginTop: 6, marginBottom: 16 },
  field: { marginBottom: 12 },
  label: { fontSize: 12, fontWeight: '700', color: colors.muted, marginBottom: 6 },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: colors.charcoal,
    fontSize: 15,
  },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  box: {
    marginTop: 8,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  boxTitle: { fontWeight: '700', color: colors.charcoal, marginBottom: 8 },
  contact: { color: colors.muted, marginBottom: 4 },
});
