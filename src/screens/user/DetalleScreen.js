import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Image } from 'react-native';
import { toggleFavorito, isFavorito, getImageSource } from '../../data/userDB';

const DetalleScreen = ({ navigation, route }) => {
    const { anime, user, setUser } = route.params;
    const [esFavorito, setEsFavorito] = useState(isFavorito(anime.id));
    const imageSource = getImageSource(anime);

    const handleTrailer = () => {
        Alert.alert('Trailer', `Reproduciendo trailer de ${anime.title}`);
    };

    const handleFavorito = () => {
        toggleFavorito(anime);
        setEsFavorito(!esFavorito);
    };

    return (
        <ScrollView style={styles.container}>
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

            <View style={styles.body}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>{anime.title}</Text>
                    <View style={[styles.statusPill, anime.status === 'En emisión' ? styles.statusActive : styles.statusDone]}>
                        <Text style={styles.statusText}>{anime.status}</Text>
                    </View>
                </View>

                <Text style={styles.genre}>{anime.genre}</Text>

                <View style={styles.stats}>
                    <View style={styles.stat}>
                        <Text style={styles.statVal}>⭐ {anime.rating}</Text>
                        <Text style={styles.statKey}>Rating</Text>
                    </View>
                    <View style={styles.stat}>
                        <Text style={styles.statVal}>{anime.episodes}</Text>
                        <Text style={styles.statKey}>Episodios</Text>
                    </View>
                    <View style={styles.stat}>
                        <Text style={styles.statVal}>{anime.year}</Text>
                        <Text style={styles.statKey}>Año</Text>
                    </View>
                    <View style={styles.stat}>
                        <Text style={styles.statVal}>{anime.language}</Text>
                        <Text style={styles.statKey}>Idioma</Text>
                    </View>
                </View>

                <Text style={styles.description}>{anime.description}</Text>

                <TouchableOpacity
                    style={[styles.favBtn, esFavorito ? styles.favBtnActive : null]}
                    onPress={handleFavorito}
                >
                    <Text style={styles.favBtnText}>
                        {esFavorito ? '💔 Eliminar de Favoritos' : '❤️ Añadir a Favorito'}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default DetalleScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0A0F' },
    hero: {
        height: 250,
        backgroundColor: '#1A1A26',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroEmoji: { fontSize: 80 },
    heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    playBtn: {
        position: 'absolute',
        width: 60,
        height: 60,
        backgroundColor: 'rgba(124,92,255,0.8)',
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    playIcon: { fontSize: 24, color: '#fff' },
    backBtn: {
        position: 'absolute',
        top: 50,
        left: 16,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 20,
        padding: 8,
    },
    backIcon: { fontSize: 20, color: '#fff' },
    body: { padding: 20 },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 6,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        flex: 1,
        marginRight: 8,
    },
    statusPill: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    statusActive: {
        backgroundColor: 'rgba(0,230,118,0.15)',
        borderWidth: 1,
        borderColor: 'rgba(0,230,118,0.3)',
    },
    statusDone: {
        backgroundColor: 'rgba(168,159,208,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(130,100,255,0.18)',
    },
    statusText: { fontSize: 10, color: '#A89FD0', fontWeight: 'bold' },
    genre: {
        color: '#7C5CFF',
        fontSize: 13,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    stats: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 16,
    },
    stat: { alignItems: 'center' },
    statVal: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
    statKey: {
        fontSize: 10,
        color: '#5C5580',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    description: {
        fontSize: 14,
        color: '#A89FD0',
        lineHeight: 22,
        marginBottom: 24,
    },
    favBtn: {
        backgroundColor: '#7C5CFF',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
    },
    favBtnActive: { backgroundColor: '#FF4D6D' },
    favBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});