import { useState, useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { loadAnimesFromStorage } from './src/data/userDB';

export default function App() {
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const init = async () => {
      await loadAnimesFromStorage();
      setLoaded(true);
    };
    init();
  }, []);

  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <AppNavigator user={user} setUser={setUser} />
    </SafeAreaProvider>
  );
}
