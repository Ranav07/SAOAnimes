import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert, Image } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAnimes, getImageSource, deleteAnime } from '../../data/userDB';

const AdminListaScreen = ({ navigation, user, setUser }) => {
    const [animes, setAnimes] = useState(getAnimes());
    const [search, setSearch] = useState('');

    useFocusEffect(
        useCallback(() => {
            setAnimes(getAnimes());
        }, [])
    );

    const filtered = animes.filter(a =>
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.genre.toLowerCase().includes(search.toLowerCase())
    );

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

    const handleLogout = () => {
        Alert.alert('Cerrar Sesión', '¿Estás seguro?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Sí', onPress: () => setUser(null) },
        ]);
    };

    const renderAnime = ({ item }) => {
        const imageSource = getImageSource(item);
        return (
        <View style={styles.item}>
            <View style={styles.itemThumb}>
                {imageSource ? (
                    <Image source={imageSource} style={styles.itemImage} />
                ) : (
                    <Text style={styles.itemEmoji}>🎬</Text>
                )}
            </View>
            <View style={styles.itemInfo}>
                <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.itemSub}>{item.genre} • {item.year}</Text>
                <View style={styles.itemBottom}>
                    <Text style={styles.itemRating}>⭐ {item.rating}</Text>
                    <View style={[styles.statusPill, item.status === 'En emisión' ? styles.statusActive : styles.statusDone]}>
                        <Text style={styles.statusText}>{item.status}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.itemActions}>
                <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() => navigation.navigate('ModalEditar', { anime: item, setAnimes })}
                >
                    <Text style={styles.editIcon}>✏️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.deleteBtn}
                    onPress={() => handleDelete(item.id, item.title)}
                >
                    <Text style={styles.deleteIcon}>🗑️</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>
                    SAO ANIMES <Text style={styles.adminTag}>Admin</Text>
                </Text>
                <View style={styles.headerActions}>
                    <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => navigation.navigate('ModalCrear', { setAnimes })}
                    >
                        <Text style={styles.addBtnText}>+ Nuevo</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleLogout}>
                        <Text style={styles.logoutIcon}>🚪</Text>
                    </TouchableOpacity>
                </View>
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

            <Text style={styles.count}>{filtered.length} anime{filtered.length !== 1 ? 's' : ''}</Text>

            <FlatList
                data={filtered}
                renderItem={renderAnime}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

export default AdminListaScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0A0F' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#12121A',
        padding: 16,
        paddingTop: 50,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(124,92,255,0.2)',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#7C5CFF',
    },
    adminTag: {
        fontSize: 12,
        color: '#5C5580',
        fontWeight: 'normal',
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    addBtn: {
        backgroundColor: '#7C5CFF',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    addBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 13,
    },
    logoutIcon: { fontSize: 22 },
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
    count: {
        fontSize: 12,
        color: '#5C5580',
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    list: { padding: 16, paddingTop: 0 },
    item: {
        flexDirection: 'row',
        backgroundColor: '#1A1A26',
        borderRadius: 12,
        padding: 12,
        marginBottom: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(124,92,255,0.15)',
    },
    itemThumb: {
        width: 52,
        height: 52,
        backgroundColor: '#22223A',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    itemImage: { width: '100%', height: '100%', borderRadius: 10 },
    itemEmoji: { fontSize: 24 },
    itemInfo: { flex: 1 },
    itemTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#fff',
    },
    itemSub: {
        fontSize: 11,
        color: '#5C5580',
        marginTop: 2,
    },
    itemBottom: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 4,
    },
    itemRating: {
        fontSize: 11,
        color: '#FFD600',
        fontWeight: 'bold',
    },
    statusPill: {
        paddingHorizontal: 8,
        paddingVertical: 2,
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
    statusText: {
        fontSize: 9,
        color: '#A89FD0',
        fontWeight: 'bold',
    },
    itemActions: {
        flexDirection: 'column',
        gap: 8,
    },
    editBtn: {
        backgroundColor: 'rgba(124,92,255,0.15)',
        borderRadius: 8,
        padding: 8,
    },
    editIcon: { fontSize: 16 },
    deleteBtn: {
        backgroundColor: 'rgba(255,77,109,0.15)',
        borderRadius: 8,
        padding: 8,
    },
    deleteIcon: { fontSize: 16 },
});