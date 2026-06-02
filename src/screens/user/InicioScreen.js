import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { getAnimes, getImageSource } from '../../data/userDB';

const InicioScreen = ({ navigation, user, setUser }) => {
    const [animes] = useState(getAnimes());

    const renderAnime = ({ item }) => {
        const imageSource = getImageSource(item);
        return (
            <View style={styles.cardWrapper}>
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
            </View>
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

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0A0F' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#12121A',
        paddingHorizontal: 16,
        paddingTop: 50,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(124,92,255,0.2)',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#7C5CFF',
        letterSpacing: 2,
    },
    grid: {
        padding: 8,
        paddingBottom: 20,
    },
    card: {
        flex: 1,
        margin: 5,
        backgroundColor: '#1A1A26',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(124,92,255,0.2)',
    },
    cardThumb: {
        height: 160,
        backgroundColor: '#12121A',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardWrapper: { width: '33.33%' },
    cardEmoji: { fontSize: 44 },
    cardImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    cardTitle: {
        color: '#F0EEFF',
        fontSize: 11,
        fontWeight: 'bold',
        padding: 8,
        paddingBottom: 2,
    },
    cardMeta: {
        color: '#5C5580',
        fontSize: 10,
        paddingHorizontal: 8,
        paddingBottom: 8,
    },
    bottomNav: {
        flexDirection: 'row',
        backgroundColor: '#12121A',
        borderTopWidth: 1,
        borderTopColor: 'rgba(124,92,255,0.2)',
        paddingBottom: 20,
        paddingTop: 10,
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        gap: 4,
    },
    navIcon: { fontSize: 24, opacity: 0.5 },
    navIconActive: { fontSize: 24 },
    navLabel: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#5C5580',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    navLabelActive: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#7C5CFF',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});