import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';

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
    imageUri: '',
  },
];

let animesList = [...initialAnimes];
let favoritosList = [];

export function getImageSource(anime) {
  if (anime.imageUri && anime.imageUri.trim() !== '') {
    return { uri: anime.imageUri };
  }
  return null;
}

export async function saveImageToAssets(uri, animeId) {
  try {
    const filename = `anime_${animeId}.jpg`;
    const destPath = `${FileSystem.documentDirectory}animes/${filename}`;

    if (uri === destPath) {
      return destPath;
    }

    await FileSystem.makeDirectoryAsync(
      `${FileSystem.documentDirectory}animes/`,
      { intermediates: true }
    );

    await FileSystem.copyAsync({ from: uri, to: destPath });
    return destPath;
  } catch (error) {
    console.error('Error guardando imagen localmente:', error);
    return uri;
  }
}

export async function deleteImageFromAssets(anime) {
  try {
    if (anime.imageUri && anime.imageUri.startsWith(FileSystem.documentDirectory)) {
      await FileSystem.deleteAsync(anime.imageUri, { idempotent: true });
    }
  } catch (error) {
    console.error('Error eliminando imagen local:', error);
  }
}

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

export function getAnimes() {
  return animesList;
}

export async function addAnime(anime) {
  let imageUri = anime.imageUri || '';

  if (imageUri && (imageUri.startsWith('file://') || imageUri.startsWith('content://')) && !imageUri.startsWith(FileSystem.documentDirectory)) {
    imageUri = await saveImageToAssets(imageUri, Date.now());
  }

  const newAnime = { ...anime, id: Date.now(), imageUri };
  animesList = [...animesList, newAnime];
  await saveAnimesToStorage();
}

export async function updateAnime(updated) {
  let imageUri = updated.imageUri || '';

  if (imageUri && (imageUri.startsWith('file://') || imageUri.startsWith('content://')) && !imageUri.startsWith(FileSystem.documentDirectory)) {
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
    await deleteImageFromAssets(anime);
  }
  animesList = animesList.filter(a => a.id !== id);
  await saveAnimesToStorage();
}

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
