import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Image } from 'react-native';
import { getAnimes, getImageSource } from '../../data/userDB';

const BusquedaScreen = ({ navigation, route }) => {
    const { user, setUser } = route.params || {};
    const [search, setSearch] = useState('');
    const animes = getAnimes();

    const filtered = animes.filter(a =>
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.genre.toLowerCase().includes(search.toLowerCase())
    );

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
                <Text style={styles.headerTitle}>Búsqueda</Text>
            </View>

            <View style={styles.searchWrap}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Buscar anime..."
                    placeholderTextColor="#5C5580"
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            {filtered.length === 0 ? (
                <View style={styles.empty}>
                    <Text style={styles.emptyIcon}>🔍</Text>
                    <Text style={styles.emptyText}>No se encontraron resultados</Text>
                </View>
            ) : (
                <FlatList
                    data={filtered}
                    renderItem={renderAnime}
                    keyExtractor={item => item.id.toString()}
                    numColumns={3}
                    contentContainerStyle={styles.grid}
                    showsVerticalScrollIndicator={false}
                />
            )}

            <View style={styles.bottomNav}>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Inicio')}
                >
                    <Text style={styles.navIcon}>🏠</Text>
                    <Text style={styles.navLabel}>Inicio</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIconActive}>🔍</Text>
                    <Text style={styles.navLabelActive}>Búsqueda</Text>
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

export default BusquedaScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0A0F' },
    header: {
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
    searchWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: 16,
        backgroundColor: '#1A1A26',
        borderRadius: 25,
        paddingHorizontal: 16,
        borderWidth: 1.5,
        borderColor: 'rgba(124,92,255,0.18)',
    },
    searchIcon: { fontSize: 16, marginRight: 8 },
    searchInput: {
        flex: 1,
        padding: 12,
        color: '#F0EEFF',
        fontSize: 14,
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
    cardImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    cardEmoji: { fontSize: 44 },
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
    empty: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 80,
    },
    emptyIcon: { fontSize: 48, marginBottom: 12 },
    emptyText: { fontSize: 14, color: '#5C5580' },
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