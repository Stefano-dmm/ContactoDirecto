import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';

export function CanalScreen() {
  const { messages, sendMessage } = useApp();
  const [text, setText] = useState('');
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.charcoal} />
        </Pressable>
        <Text style={styles.title}>Canal con afectado</Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.from === 'rescatista' ? styles.me : styles.them,
            ]}
          >
            <Text
              style={[
                styles.text,
                item.from === 'rescatista' && { color: colors.white },
              ]}
            >
              {item.text}
            </Text>
          </View>
        )}
      />

      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Mensaje al afectado…"
          placeholderTextColor={colors.muted}
        />
        <Pressable
          style={styles.send}
          onPress={() => {
            if (!text.trim()) return;
            sendMessage(text.trim(), 'rescatista');
            setText('');
          }}
        >
          <Ionicons name="send" size={18} color={colors.white} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { fontWeight: '700', color: colors.charcoal },
  bubble: {
    maxWidth: '80%',
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  me: { alignSelf: 'flex-end', backgroundColor: colors.available },
  them: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: { color: colors.charcoal },
  composer: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 10,
    paddingHorizontal: 12,
    color: colors.charcoal,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.available,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
