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

export function ChatScreen() {
  const { messages, sendMessage } = useApp();
  const [text, setText] = useState('');
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.charcoal} />
        </Pressable>
        <Text style={styles.title}>Canal directo</Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.from === 'afectado'
                ? styles.me
                : item.from === 'sistema'
                  ? styles.sys
                  : styles.them,
            ]}
          >
            <Text
              style={[
                styles.bubbleText,
                item.from === 'afectado' && { color: colors.white },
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
          placeholder="Escribe un mensaje…"
          placeholderTextColor={colors.muted}
        />
        <Pressable
          style={styles.send}
          onPress={() => {
            if (!text.trim()) return;
            sendMessage(text.trim(), 'afectado');
            setText('');
            setTimeout(() => {
              sendMessage(
                'Rescatista: estamos en camino. Mantén la calma.',
                'rescatista'
              );
            }, 800);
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  title: { fontWeight: '700', fontSize: 16, color: colors.charcoal },
  list: { padding: 16, gap: 8 },
  bubble: {
    maxWidth: '82%',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  me: { alignSelf: 'flex-end', backgroundColor: colors.institutional },
  them: { alignSelf: 'flex-start', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  sys: { alignSelf: 'center', backgroundColor: colors.availableBg },
  bubbleText: { color: colors.charcoal, fontSize: 14, lineHeight: 20 },
  composer: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.charcoal,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.institutional,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
