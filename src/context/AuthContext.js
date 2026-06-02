import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [users, setUsers] = useState([
    { id: 1, username: 'admin', email: 'admin@saoanimes.com', password: 'admin123', role: 'admin' },
    { id: 2, username: 'User001', email: 'user@gmail.com', password: 'user1234', role: 'user' },
  ]);

  const [animes, setAnimes] = useState([
    { id: 1, title: 'Sword Art Online', genre: 'Acción / RPG', year: 2012, episodes: 25, rating: 8.2, language: 'Subtitulado', status: 'Finalizado', description: 'En el año 2022, miles de jugadores quedan atrapados dentro de un MMORPG de realidad virtual.' },
    { id: 2, title: 'Attack on Titan', genre: 'Acción / Drama', year: 2013, episodes: 87, rating: 9.0, language: 'Doblado', status: 'Finalizado', description: 'La humanidad vive encerrada en ciudades rodeadas de enormes murallas para protegerse de los Titanes.' },
    { id: 3, title: 'Demon Slayer', genre: 'Acción / Sobrenatural', year: 2019, episodes: 44, rating: 8.7, language: 'Subtitulado', status: 'En emisión', description: 'Tanjiro se convierte en cazador de demonios para salvar a su hermana.' },
    { id: 4, title: 'One Piece', genre: 'Aventura / Comedia', year: 1999, episodes: 1100, rating: 8.9, language: 'Subtitulado', status: 'En emisión', description: 'Monkey D. Luffy se embarca en una aventura para encontrar el tesoro más grande del mundo.' },
    { id: 5, title: 'Naruto', genre: 'Acción / Aventura', year: 2002, episodes: 220, rating: 8.3, language: 'Doblado', status: 'Finalizado', description: 'Un joven ninja que sueña con convertirse en el líder de su aldea.' },
    { id: 6, title: 'Dragon Ball Z', genre: 'Acción / Aventura', year: 1989, episodes: 291, rating: 8.8, language: 'Doblado', status: 'Finalizado', description: 'Goku y sus amigos defienden la Tierra contra villanos cada vez más poderosos.' },
  ]);

  const [favoritos, setFavoritos] = useState([]);

  const login = (email, password) => {
    const found = users.find(u => u.email === email && u.password === password);
    if (found) { setUser(found); return { success: true, user: found }; }
    return { success: false, message: 'Correo o contraseña incorrectos' };
  };

  const register = (username, email, password) => {
    if (users.find(u => u.email === email)) return { success: false, message: 'El correo ya está registrado' };
    const newUser = { id: Date.now(), username, email, password, role: 'user' };
    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    return { success: true };
  };

  const logout = () => setUser(null);

  const addAnime = (anime) => setAnimes(prev => [...prev, { ...anime, id: Date.now() }]);
  const updateAnime = (anime) => setAnimes(prev => prev.map(a => a.id === anime.id ? anime : a));
  const deleteAnime = (id) => setAnimes(prev => prev.filter(a => a.id !== id));

  const toggleFavorito = (anime) => {
    const exists = favoritos.find(f => f.id === anime.id);
    if (exists) setFavoritos(prev => prev.filter(f => f.id !== anime.id));
    else setFavoritos(prev => [...prev, anime]);
  };

  const isFavorito = (id) => favoritos.some(f => f.id === id);

  return (
    <AuthContext.Provider value={{ user, animes, favoritos, login, register, logout, addAnime, updateAnime, deleteAnime, toggleFavorito, isFavorito }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);