import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Image, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { addAnime, getAnimes } from '../../data/userDB';

const ModalCrearScreen = ({ navigation, route }) => {
    const { setAnimes } = route.params;
    const [form, setForm] = useState({
        title: '',
        genre: '',
        year: '',
        episodes: '',
        rating: '',
        language: 'Subtitulado',
        status: 'En emisión',
        description: '',
        imageUri: '',
    });
    const [loading, setLoading] = useState(false);

    const set = (key) => (value) => setForm(prev => ({ ...prev, [key]: value }));

    const pickImage = async () => {
        console.log('pickImage called');
        try {
            const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
            console.log('Permission result:', JSON.stringify(permission));
            if (!permission.granted) {
                Alert.alert('Permiso denegado', 'Necesitas permitir el acceso a la galería');
                return;
            }
            console.log('Launching image library...');
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [3, 4],
                quality: 0.8,
            });
            console.log('Result:', JSON.stringify(result));
            if (!result.canceled) {
                set('imageUri')(result.assets[0].uri);
            }
        } catch (error) {
            console.error('pickImage error:', error);
            Alert.alert('Error', 'No se pudo abrir la galería: ' + error.message);
        }
    };

    const handleCreate = async () => {
        if (!form.title || !form.genre) {
            Alert.alert('Error', 'Título y género son obligatorios');
            return;
        }
        setLoading(true);
        try {
            await addAnime({
                ...form,
                year: parseInt(form.year) || 2024,
                episodes: parseInt(form.episodes) || 0,
                rating: parseFloat(form.rating) || 0,
            });
            setAnimes(getAnimes());
            if (navigation.canGoBack()) {
                navigation.goBack();
            }
        } catch (error) {
            Alert.alert('Error', 'Ocurrió un error al crear el anime');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>➕ Nuevo Anime</Text>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.closeBtn}>✕</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.form}>

                {/* IMAGEN */}
                <Text style={styles.label}>IMAGEN DE PORTADA</Text>
                <View style={styles.imageSection}>
                    {form.imageUri ? (
                        <Image source={{ uri: form.imageUri }} style={styles.imagePreview} />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <Text style={styles.imagePlaceholderIcon}>🎬</Text>
                            <Text style={styles.imagePlaceholderText}>Sin imagen</Text>
                        </View>
                    )}
                    <View style={styles.imageButtons}>
                        <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
                            <Text style={styles.imageBtnText}>📷 Galería</Text>
                        </TouchableOpacity>
                        <Text style={styles.imageOr}>ó</Text>
                        <TextInput
                            style={styles.imageUrlInput}
                            placeholder="Pegar URL de imagen..."
                            placeholderTextColor="#5C5580"
                            value={form.imageUri}
                            onChangeText={set('imageUri')}
                        />
                    </View>
                </View>

                <Text style={styles.label}>TÍTULO *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ej: Naruto Shippuden"
                    placeholderTextColor="#5C5580"
                    value={form.title}
                    onChangeText={set('title')}
                />

                <Text style={styles.label}>GÉNERO *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ej: Acción / Aventura"
                    placeholderTextColor="#5C5580"
                    value={form.genre}
                    onChangeText={set('genre')}
                />

                <View style={styles.row}>
                    <View style={styles.rowItem}>
                        <Text style={styles.label}>AÑO</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="2024"
                            placeholderTextColor="#5C5580"
                            value={form.year}
                            onChangeText={set('year')}
                            keyboardType="numeric"
                        />
                    </View>
                    <View style={styles.rowItem}>
                        <Text style={styles.label}>EPISODIOS</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="24"
                            placeholderTextColor="#5C5580"
                            value={form.episodes}
                            onChangeText={set('episodes')}
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                <View style={styles.row}>
                    <View style={styles.rowItem}>
                        <Text style={styles.label}>RATING</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="8.5"
                            placeholderTextColor="#5C5580"
                            value={form.rating}
                            onChangeText={set('rating')}
                            keyboardType="numeric"
                        />
                    </View>
                    <View style={styles.rowItem}>
                        <Text style={styles.label}>ESTADO</Text>
                        <TouchableOpacity
                            style={styles.selector}
                            onPress={() => set('status')(form.status === 'En emisión' ? 'Finalizado' : 'En emisión')}
                        >
                            <Text style={styles.selectorText}>{form.status}</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <Text style={styles.label}>IDIOMA</Text>
                <TouchableOpacity
                    style={styles.selector}
                    onPress={() => set('language')(form.language === 'Subtitulado' ? 'Doblado' : 'Subtitulado')}
                >
                    <Text style={styles.selectorText}>{form.language}</Text>
                </TouchableOpacity>

                <Text style={styles.label}>DESCRIPCIÓN</Text>
                <TextInput
                    style={[styles.input, styles.textarea]}
                    placeholder="Descripción del anime..."
                    placeholderTextColor="#5C5580"
                    value={form.description}
                    onChangeText={set('description')}
                    multiline
                    numberOfLines={4}
                />

                <View style={styles.actions}>
                    <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
                        <Text style={styles.cancelText}>Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.createBtn} onPress={handleCreate} disabled={loading}>
                        {loading ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            <Text style={styles.createText}>CREAR</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

export default ModalCrearScreen;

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
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#7C5CFF' },
    closeBtn: { fontSize: 20, color: '#A89FD0' },
    form: { padding: 20, gap: 12 },
    label: { fontSize: 12, fontWeight: 'bold', color: '#A89FD0', letterSpacing: 1.5 },
    input: {
        backgroundColor: '#1A1A26',
        borderWidth: 1.5,
        borderColor: 'rgba(124,92,255,0.18)',
        borderRadius: 8,
        padding: 14,
        color: '#F0EEFF',
        fontSize: 14,
    },
    textarea: { height: 100, textAlignVertical: 'top' },
    row: { flexDirection: 'row', gap: 12 },
    rowItem: { flex: 1, gap: 6 },
    selector: {
        backgroundColor: '#1A1A26',
        borderWidth: 1.5,
        borderColor: 'rgba(124,92,255,0.18)',
        borderRadius: 8,
        padding: 14,
    },
    selectorText: { color: '#F0EEFF', fontSize: 14 },
    imageSection: { gap: 12 },
    imagePreview: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        resizeMode: 'cover',
    },
    imagePlaceholder: {
        width: '100%',
        height: 200,
        backgroundColor: '#1A1A26',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(124,92,255,0.18)',
        borderStyle: 'dashed',
    },
    imagePlaceholderIcon: { fontSize: 40, marginBottom: 8 },
    imagePlaceholderText: { color: '#5C5580', fontSize: 13 },
    imageButtons: { gap: 8 },
    imageBtn: {
        backgroundColor: '#1A1A26',
        borderWidth: 1.5,
        borderColor: '#7C5CFF',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center',
    },
    imageBtnText: { color: '#7C5CFF', fontWeight: 'bold', fontSize: 14 },
    imageOr: { color: '#5C5580', textAlign: 'center', fontSize: 13 },
    imageUrlInput: {
        backgroundColor: '#1A1A26',
        borderWidth: 1.5,
        borderColor: 'rgba(124,92,255,0.18)',
        borderRadius: 8,
        padding: 12,
        color: '#F0EEFF',
        fontSize: 13,
    },
    actions: { flexDirection: 'row', gap: 12, marginTop: 8 },
    cancelBtn: {
        flex: 1,
        backgroundColor: '#1A1A26',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(124,92,255,0.18)',
    },
    cancelText: { color: '#A89FD0', fontWeight: 'bold', fontSize: 15 },
    createBtn: {
        flex: 1,
        backgroundColor: '#7C5CFF',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
    },
    createText: { color: '#fff', fontWeight: 'bold', fontSize: 15, letterSpacing: 1 },
});