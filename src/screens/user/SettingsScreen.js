import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Image } from 'react-native';
import { getFavoritos, getImageSource } from '../../data/userDB';

const SettingsScreen = ({ navigation, user, setUser }) => {
    const [favoritos] = useState(getFavoritos());

    const handleLogout = () => {
        Alert.alert('Cerrar Sesión', '¿Estás seguro?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Sí', onPress: () => setUser(null) },
        ]);
    };

    const renderFavorito = ({ item }) => {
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
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
            </View>

            <View style={styles.profile}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarIcon}>👤</Text>
                </View>
                <Text style={styles.username}>{user?.nombre}</Text>
                <Text style={styles.email}>{user?.correo}</Text>
                <View style={styles.rolePill}>
                    <Text style={styles.roleText}>
                        {user?.role === 'admin' ? '🛡️ Admin' : '👤 Usuario'}
                    </Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>❤️ Mis Favoritos</Text>

            {favoritos.length === 0 ? (
                <View style={styles.empty}>
                    <Text style={styles.emptyIcon}>💔</Text>
                    <Text style={styles.emptyText}>No tienes favoritos aún</Text>
                </View>
            ) : (
                <FlatList
                    data={favoritos}
                    renderItem={renderFavorito}
                    keyExtractor={item => item.id.toString()}
                    numColumns={3}
                    contentContainerStyle={styles.grid}
                    showsVerticalScrollIndicator={false}
                />
            )}

            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Text style={styles.logoutText}>Cerrar Sesión</Text>
            </TouchableOpacity>
        </View>
    );
};

export default SettingsScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0A0F' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#12121A',
        padding: 16,
        paddingTop: 50,
        gap: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(124,92,255,0.2)',
    },
    backIcon: { fontSize: 22, color: '#A89FD0' },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#7C5CFF',
        letterSpacing: 2,
    },
    profile: {
        alignItems: 'center',
        padding: 24,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(124,92,255,0.15)',
    },
    avatar: {
        width: 80,
        height: 80,
        backgroundColor: '#1A1A26',
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(124,92,255,0.3)',
        marginBottom: 12,
    },
    avatarIcon: { fontSize: 36 },
    username: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    email: { fontSize: 13, color: '#5C5580', marginBottom: 8 },
    rolePill: {
        backgroundColor: 'rgba(124,92,255,0.15)',
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderWidth: 1,
        borderColor: 'rgba(124,92,255,0.3)',
    },
    roleText: { fontSize: 12, color: '#7C5CFF', fontWeight: 'bold' },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    grid: { padding: 12 },
    card: {
        flex: 1,
        margin: 4,
        backgroundColor: '#1A1A26',
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(124,92,255,0.15)',
    },
    cardThumb: {
        height: 100,
        backgroundColor: '#22223A',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardWrapper: { width: '33.33%' },
    cardImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    cardEmoji: { fontSize: 32 },
    cardTitle: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: 'bold',
        padding: 6,
    },
    empty: {
        alignItems: 'center',
        padding: 24,
    },
    emptyIcon: { fontSize: 40, marginBottom: 8 },
    emptyText: { fontSize: 14, color: '#5C5580' },
    logoutBtn: {
        margin: 16,
        backgroundColor: '#FF4D6D',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
    },
    logoutText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 1,
    },
});