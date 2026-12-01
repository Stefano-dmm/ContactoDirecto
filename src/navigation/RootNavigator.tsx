import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';
import { RoleSelectScreen } from '../screens/RoleSelectScreen';
import { HomeSosScreen } from '../screens/afectado/HomeSosScreen';
import { MapaScreen } from '../screens/afectado/MapaScreen';
import { FichaScreen } from '../screens/afectado/FichaScreen';
import { VozScreen } from '../screens/afectado/VozScreen';
import { SeguimientoScreen } from '../screens/afectado/SeguimientoScreen';
import { CancelarActivacionScreen } from '../screens/afectado/CancelarActivacionScreen';
import { ChatScreen } from '../screens/afectado/ChatScreen';
import { AyudaScreen } from '../screens/afectado/AyudaScreen';
import { BandejaScreen } from '../screens/respondedor/BandejaScreen';
import { DetalleScreen } from '../screens/respondedor/DetalleScreen';
import { CanalScreen } from '../screens/respondedor/CanalScreen';
import { PanelScreen } from '../screens/admin/PanelScreen';
import {
  AfectadoStackParamList,
  AfectadoTabParamList,
  RescatistaStackParamList,
} from './types';

const AfectadoStack = createNativeStackNavigator<AfectadoStackParamList>();
const AfectadoTabs = createBottomTabNavigator<AfectadoTabParamList>();
const RescatistaStack = createNativeStackNavigator<RescatistaStackParamList>();

function AfectadoTabNavigator() {
  return (
    <AfectadoTabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.institutional,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, keyof typeof Ionicons.glyphMap> = {
            Inicio: 'home',
            Mapa: 'map',
            Ficha: 'document-text',
          };
          return <Ionicons name={map[route.name]} size={size} color={color} />;
        },
      })}
    >
      <AfectadoTabs.Screen name="Inicio" component={HomeSosScreen} />
      <AfectadoTabs.Screen name="Mapa" component={MapaScreen} />
      <AfectadoTabs.Screen
        name="Ficha"
        component={FichaScreen}
        options={{ title: 'Mi ficha' }}
      />
    </AfectadoTabs.Navigator>
  );
}

function AfectadoNavigator() {
  return (
    <AfectadoStack.Navigator screenOptions={{ headerShown: false }}>
      <AfectadoStack.Screen name="Tabs" component={AfectadoTabNavigator} />
      <AfectadoStack.Screen name="Voz" component={VozScreen} />
      <AfectadoStack.Screen name="Cancelar" component={CancelarActivacionScreen} />
      <AfectadoStack.Screen name="Seguimiento" component={SeguimientoScreen} />
      <AfectadoStack.Screen name="Chat" component={ChatScreen} />
      <AfectadoStack.Screen name="Ayuda" component={AyudaScreen} />
    </AfectadoStack.Navigator>
  );
}

function RescatistaNavigator() {
  return (
    <RescatistaStack.Navigator screenOptions={{ headerShown: false }}>
      <RescatistaStack.Screen name="Bandeja" component={BandejaScreen} />
      <RescatistaStack.Screen name="Detalle" component={DetalleScreen} />
      <RescatistaStack.Screen name="Canal" component={CanalScreen} />
    </RescatistaStack.Navigator>
  );
}

export function RootNavigator() {
  const { role } = useApp();

  if (!role) {
    return <RoleSelectScreen />;
  }

  if (role === 'admin') {
    return <PanelScreen />;
  }

  return (
    <NavigationContainer>
      {role === 'afectado' ? <AfectadoNavigator /> : <RescatistaNavigator />}
    </NavigationContainer>
  );
}
