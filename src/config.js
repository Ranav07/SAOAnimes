import Constants from 'expo-constants';

const SERVER_PORT = 3000;

export function getServerUrl() {
  try {
    const hostUri = Constants?.expoConfig?.hostUri;
    if (hostUri) {
      const ip = hostUri.split(':')[0];
      return `http://${ip}:${SERVER_PORT}`;
    }
  } catch (_) {}

  try {
    const debuggerHost = Constants?.expoConfig?.extra?.debuggerHost;
    if (debuggerHost) {
      return `http://${debuggerHost.split(':')[0]}:${SERVER_PORT}`;
    }
  } catch (_) {}

  return `http://localhost:${SERVER_PORT}`;
}
