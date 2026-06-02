import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import InicioScreen from "../screens/user/InicioScreen";
import DetalleScreen from "../screens/user/DetalleScreen";
import BusquedaScreen from "../screens/user/BusquedaScreen";
import SettingsScreen from "../screens/user/SettingsScreen";
import AdminListaScreen from "../screens/admin/AdminListaScreen";
import ModalCrearScreen from "../screens/admin/ModalCrearScreen";
import ModalEditarScreen from "../screens/admin/ModalEditarScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator({ user, setUser }) {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        {!user ? (
          <>
            <Stack.Screen name="Login">
              {props => <LoginScreen {...props} setUser={setUser} />}
            </Stack.Screen>
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : user.role === 'admin' ? (
          <>
            <Stack.Screen name="AdminLista">
              {props => <AdminListaScreen {...props} user={user} setUser={setUser} />}
            </Stack.Screen>
            <Stack.Screen name="ModalCrear" component={ModalCrearScreen} />
            <Stack.Screen name="ModalEditar" component={ModalEditarScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Inicio">
              {props => <InicioScreen {...props} user={user} setUser={setUser} />}
            </Stack.Screen>
            <Stack.Screen name="Detalle" component={DetalleScreen} />
            <Stack.Screen name="Busqueda" component={BusquedaScreen} />
            <Stack.Screen name="Settings">
              {props => <SettingsScreen {...props} user={user} setUser={setUser} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}