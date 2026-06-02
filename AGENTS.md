# AGENTS.md — SAO ANIMES
## Prompt para OpenCode

Eres un agente experto en React Native con Expo. Tu tarea es hacer los siguientes cambios en el proyecto SAO ANIMES. Lee todo antes de empezar y sigue las instrucciones en orden.

---

## CONTEXTO DEL PROYECTO

- Proyecto creado con: `npx create-expo-app@latest SAOAnimes --template blank`
- Navegación: `@react-navigation/native-stack`
- Sin Context API, el estado del usuario se maneja en App.js con useState
- Las imágenes deben almacenarse en la carpeta `assets/` del proyecto
- Los datos persisten con `@react-native-async-storage/async-storage`

---

## CAMBIOS REQUERIDOS

### CAMBIO 1 — Instalar dependencias

Ejecuta estos comandos en la terminal:

```bash
npx expo install @react-native-async-storage/async-storage
npx expo install expo-image-picker
npx expo install expo-file-system
```

---

### CAMBIO 2 — Crear carpeta assets/animes

Dentro de la carpeta `assets/` del proyecto, crea una subcarpeta llamada `animes/`. Esta carpeta almacenará las imágenes de portada de los animes.

```
assets/
  animes/        ← crear esta carpeta
```

---

### CAMBIO 3 — Modificar src/data/userDB.js

Reemplaza el archivo completo con el siguiente código. Los cambios principales son:

1. Los animes predefinidos cargan sus imágenes desde `assets/animes/` usando `require()`
2. Se agrega AsyncStorage para que los datos persistan entre sesiones
3. La función `deleteAnime` también borra el archivo de imagen local si existe
4. Se agregan funciones `saveAnimesToStorage` y `loadAnimesFromStorage`

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';

// Imágenes predefinidas desde assets
const defaultImages = {
  'sword_art_online': require('../../assets/animes/sword_art_online.jpg'),
  'attack_on_titan': require('../../assets/animes/attack_on_titan.jpg'),
  'demon_slayer': require('../../assets/animes/demon_slayer.jpg'),
  'one_piece': require('../../assets/animes/one_piece.jpg'),
  'naruto': require('../../assets/animes/naruto.jpg'),
  'dragon_ball_z': require('../../assets/animes/dragon_ball_z.jpg'),
};

// Base de datos de usuarios en memoria
const users = {
  'admin@saoanimes.com': {
    nombre: 'Admin',
    correo: 'admin@saoanimes.com',
    password: 'admin123',
    role: 'admin'
  },
  'user@gmail.com': {
    nombre: 'User001',
    correo: 'user@gmail.com',
    password: 'user1234',
    role: 'user'
  },
};

// Lista inicial de animes con imágenes desde assets
export const initialAnimes = [
  {
    id: 1,
    title: 'Sword Art Online',
    genre: 'Acción / RPG',
    year: 2012,
    episodes: 25,
    rating: 8.2,
    language: 'Subtitulado',
    status: 'Finalizado',
    description: 'En el año 2022, miles de jugadores quedan atrapados dentro de un MMORPG de realidad virtual.',
    imageKey: 'sword_art_online',
    imageUri: '',
  },
  {
    id: 2,
    title: 'Attack on Titan',
    genre: 'Acción / Drama',
    year: 2013,
    episodes: 87,
    rating: 9.0,
    language: 'Doblado',
    status: 'Finalizado',
    description: 'La humanidad vive encerrada en ciudades rodeadas de enormes murallas para protegerse de los Titanes.',
    imageKey: 'attack_on_titan',
    imageUri: '',
  },
  {
    id: 3,
    title: 'Demon Slayer',
    genre: 'Acción / Sobrenatural',
    year: 2019,
    episodes: 44,
    rating: 8.7,
    language: 'Subtitulado',
    status: 'En emisión',
    description: 'Tanjiro se convierte en cazador de demonios para salvar a su hermana.',
    imageKey: 'demon_slayer',
    imageUri: '',
  },
  {
    id: 4,
    title: 'One Piece',
    genre: 'Aventura / Comedia',
    year: 1999,
    episodes: 1100,
    rating: 8.9,
    language: 'Subtitulado',
    status: 'En emisión',
    description: 'Monkey D. Luffy se embarca en una aventura para encontrar el tesoro más grande del mundo.',
    imageKey: 'one_piece',
    imageUri: '',
  },
  {
    id: 5,
    title: 'Naruto',
    genre: 'Acción / Aventura',
    year: 2002,
    episodes: 220,
    rating: 8.3,
    language: 'Doblado',
    status: 'Finalizado',
    description: 'Un joven ninja que sueña con convertirse en el líder de su aldea.',
    imageKey: 'naruto',
    imageUri: '',
  },
  {
    id: 6,
    title: 'Dragon Ball Z',
    genre: 'Acción / Aventura',
    year: 1989,
    episodes: 291,
    rating: 8.8,
    language: 'Doblado',
    status: 'Finalizado',
    description: 'Goku y sus amigos defienden la Tierra contra villanos cada vez más poderosos.',
    imageKey: 'dragon_ball_z',
    imageUri: '',
  },
];

let animesList = [...initialAnimes];
let favoritosList = [];

// ─── FUNCIONES DE IMAGEN ────────────────────────────────────────────────────

// Retorna la fuente de imagen correcta según el anime
export function getImageSource(anime) {
  // Si tiene URI local (galería o URL externa), la usa
  if (anime.imageUri && anime.imageUri.trim() !== '') {
    return { uri: anime.imageUri };
  }
  // Si tiene imageKey, usa la imagen de assets
  if (anime.imageKey && defaultImages[anime.imageKey]) {
    return defaultImages[anime.imageKey];
  }
  // Sin imagen
  return null;
}

// Copia una imagen de la galería a assets/animes/ y retorna la ruta
export async function saveImageToAssets(uri, animeId) {
  try {
    const filename = `anime_${animeId}.jpg`;
    const destPath = `${FileSystem.documentDirectory}animes/${filename}`;

    // Crear carpeta si no existe
    await FileSystem.makeDirectoryAsync(
      `${FileSystem.documentDirectory}animes/`,
      { intermediates: true }
    );

    // Copiar imagen
    await FileSystem.copyAsync({ from: uri, to: destPath });
    return destPath;
  } catch (error) {
    console.error('Error guardando imagen:', error);
    return uri; // Si falla, usa la URI original
  }
}

// Elimina la imagen local de un anime
export async function deleteImageFromAssets(anime) {
  try {
    if (anime.imageUri && anime.imageUri.startsWith(FileSystem.documentDirectory)) {
      await FileSystem.deleteAsync(anime.imageUri, { idempotent: true });
    }
  } catch (error) {
    console.error('Error eliminando imagen:', error);
  }
}

// ─── ASYNCSTORAGE ────────────────────────────────────────────────────────────

export async function saveAnimesToStorage() {
  try {
    await AsyncStorage.setItem('animes', JSON.stringify(animesList));
  } catch (error) {
    console.error('Error guardando animes:', error);
  }
}

export async function loadAnimesFromStorage() {
  try {
    const stored = await AsyncStorage.getItem('animes');
    if (stored) {
      animesList = JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error cargando animes:', error);
  }
}

// ─── USUARIOS ────────────────────────────────────────────────────────────────

export function saveUser(nombre, correo, password) {
  if (users[correo]) return false;
  users[correo] = { nombre, correo, password, role: 'user' };
  return true;
}

export function validateUser(correo, password) {
  const user = users[correo];
  if (!user) return { ok: false, reason: 'not_found' };
  if (user.password !== password) return { ok: false, reason: 'wrong_password' };
  return { ok: true, user };
}

// ─── CRUD ANIMES ─────────────────────────────────────────────────────────────

export function getAnimes() {
  return animesList;
}

export async function addAnime(anime) {
  let imageUri = anime.imageUri || '';

  // Si la imagen viene de la galería, copiarla a documentDirectory
  if (imageUri && !imageUri.startsWith('http') && !imageUri.startsWith(FileSystem.documentDirectory)) {
    imageUri = await saveImageToAssets(imageUri, Date.now());
  }

  const newAnime = { ...anime, id: Date.now(), imageUri, imageKey: '' };
  animesList.push(newAnime);
  await saveAnimesToStorage();
}

export async function updateAnime(updated) {
  let imageUri = updated.imageUri || '';

  // Si la imagen viene de la galería, copiarla a documentDirectory
  if (imageUri && !imageUri.startsWith('http') && !imageUri.startsWith(FileSystem.documentDirectory)) {
    imageUri = await saveImageToAssets(imageUri, updated.id);
  }

  animesList = animesList.map(a =>
    a.id === updated.id ? { ...updated, imageUri } : a
  );
  await saveAnimesToStorage();
}

export async function deleteAnime(id) {
  const anime = animesList.find(a => a.id === id);
  if (anime) {
    // Elimina la imagen local si existe
    await deleteImageFromAssets(anime);
  }
  animesList = animesList.filter(a => a.id !== id);
  await saveAnimesToStorage();
}

// ─── FAVORITOS ───────────────────────────────────────────────────────────────

export function getFavoritos() {
  return favoritosList;
}

export function toggleFavorito(anime) {
  const exists = favoritosList.find(f => f.id === anime.id);
  if (exists) {
    favoritosList = favoritosList.filter(f => f.id !== anime.id);
  } else {
    favoritosList.push(anime);
  }
}

export function isFavorito(id) {
  return favoritosList.some(f => f.id === id);
}
```

---

### CAMBIO 4 — Modificar App.js

Agrega la carga de animes desde AsyncStorage al iniciar la app:

```javascript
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
```

---

### CAMBIO 5 — Modificar InicioScreen.js

Actualiza el renderAnime para mostrar imágenes usando `getImageSource`:

```javascript
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { getAnimes, getImageSource } from '../../data/userDB';

const InicioScreen = ({ navigation, user, setUser }) => {
    const [animes, setAnimes] = useState(getAnimes());

    const renderAnime = ({ item }) => {
        const imageSource = getImageSource(item);
        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate('Detalle', { anime: item, user, setUser })}
            >
                <View style={styles.cardThumb}>
                    {imageSource ? (
                        <Image source={imageSource} style={styles.cardImage} />
                    ) : (
                        <Text style={styles.cardEmoji}>🎬</Text>
                    )}
                </View>
                <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.cardMeta}>{item.year}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>SAO ANIMES</Text>
            </View>
            <FlatList
                data={animes}
                renderItem={renderAnime}
                keyExtractor={item => item.id.toString()}
                numColumns={3}
                contentContainerStyle={styles.grid}
                showsVerticalScrollIndicator={false}
            />
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIconActive}>🏠</Text>
                    <Text style={styles.navLabelActive}>Inicio</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Busqueda', { user, setUser })}
                >
                    <Text style={styles.navIcon}>🔍</Text>
                    <Text style={styles.navLabel}>Búsqueda</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Settings', { user, setUser })}
                >
                    <Text style={styles.navIcon}>⚙️</Text>
                    <Text style={styles.navLabel}>Settings</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default InicioScreen;

// Agrega cardImage a los styles existentes:
// cardImage: { width: '100%', height: '100%', resizeMode: 'cover' },
```

---

### CAMBIO 6 — Modificar DetalleScreen.js

Actualiza el hero para mostrar la imagen del anime:

```javascript
// Agrega este import al inicio:
import { getImageSource } from '../../data/userDB';

// Dentro del componente agrega:
const imageSource = getImageSource(anime);

// Reemplaza el View hero con:
<View style={styles.hero}>
    {imageSource ? (
        <Image source={imageSource} style={styles.heroImage} />
    ) : (
        <Text style={styles.heroEmoji}>🎬</Text>
    )}
    <TouchableOpacity style={styles.playBtn} onPress={handleTrailer}>
        <Text style={styles.playIcon}>▶</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backIcon}>←</Text>
    </TouchableOpacity>
</View>

// Agrega heroImage a los styles:
// heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
```

---

### CAMBIO 7 — Modificar AdminListaScreen.js

Las funciones deleteAnime y las que llaman a getAnimes ahora son async porque usan AsyncStorage:

```javascript
// Cambia handleDelete para usar await:
const handleDelete = (id, title) => {
    Alert.alert('Eliminar', `¿Eliminar "${title}"?`, [
        { text: 'Cancelar', style: 'cancel' },
        {
            text: 'Eliminar',
            style: 'destructive',
            onPress: async () => {
                await deleteAnime(id);
                setAnimes(getAnimes());
            }
        },
    ]);
};
```

---

### CAMBIO 8 — Agregar imágenes de portada en assets/animes/

Descarga o copia las siguientes imágenes en la carpeta `assets/animes/` con exactamente estos nombres:
- `sword_art_online.jpg`
- `attack_on_titan.jpg`
- `demon_slayer.jpg`
- `one_piece.jpg`
- `naruto.jpg`
- `dragon_ball_z.jpg`

Si no tienes las imágenes, puedes usar cualquier imagen JPG con esos nombres como placeholder hasta conseguir las originales.

---

## RESUMEN DE ARCHIVOS A MODIFICAR

| Archivo | Tipo de cambio |
|---|---|
| src/data/userDB.js | Reemplazar completo |
| App.js | Reemplazar completo |
| src/screens/user/InicioScreen.js | Agregar Image y getImageSource |
| src/screens/user/DetalleScreen.js | Agregar Image en el hero |
| src/screens/admin/AdminListaScreen.js | Hacer handleDelete async |
| assets/animes/ | Crear carpeta y agregar imágenes |

---

## NOTAS IMPORTANTES

1. Las funciones `addAnime`, `updateAnime` y `deleteAnime` ahora son **async** porque usan AsyncStorage. Asegúrate de usar `await` cuando las llames desde ModalCrearScreen y ModalEditarScreen.
2. La función `getImageSource(anime)` maneja los tres casos: imagen de assets (require), imagen local (FileSystem) y URL externa (http).
3. Si el require de las imágenes en defaultImages falla porque los archivos no existen aún, comenta ese bloque temporalmente hasta tener las imágenes.
4. El `loadAnimesFromStorage` en App.js carga los datos guardados. La primera vez que corre, AsyncStorage está vacío y usa `initialAnimes` como base.
