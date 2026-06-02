import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Pressable } from 'react-native';
import { validateUser } from '../../data/userDB';

const LoginScreen = ({ navigation, setUser }) => {
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (!correo || !password) {
            Alert.alert('Error', 'Debes ingresar correo y contraseña');
            return;
        }

        const result = validateUser(correo, password);

        if (!result.ok) {
            if (result.reason === 'not_found') {
                Alert.alert('Error', 'No existe un usuario con ese correo');
            } else if (result.reason === 'wrong_password') {
                Alert.alert('Error', 'Contraseña incorrecta');
            }
            return;
        }

        setUser(result.user);
    };

    return (
        <View style={styles.container}>
            <View style={styles.logoWrap}>
                <View style={styles.logoBox}>
                    <Text style={styles.logoIcon}>📺</Text>
                </View>
                <Text style={styles.logoText}>SAO ANIMES</Text>
                <Text style={styles.logoSub}>TU UNIVERSO ANIME</Text>
            </View>

            <View style={styles.form}>
                <Text style={styles.label}>CORREO ELECTRÓNICO</Text>
                <TextInput
                    style={styles.input}
                    placeholder="correo@ejemplo.com"
                    placeholderTextColor="#5C5580"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={correo}
                    onChangeText={setCorreo}
                />

                <Text style={styles.label}>CONTRASEÑA</Text>
                <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    placeholderTextColor="#5C5580"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity style={styles.btnPrimary} onPress={handleLogin}>
                    <Text style={styles.btnText}>INGRESAR</Text>
                </TouchableOpacity>

                <View style={styles.registerLink}>
                    <Pressable onPress={() => navigation.navigate('Register')}>
                        <Text style={styles.linkText}>
                            ¿No tienes cuenta? <Text style={styles.linkPurple}>Regístrate</Text>
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0F',
        padding: 24,
        justifyContent: 'center',
    },
    logoWrap: {
        alignItems: 'center',
        marginBottom: 44,
    },
    logoBox: {
        width: 72,
        height: 72,
        backgroundColor: '#1A1A26',
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(124,92,255,0.3)',
    },
    logoIcon: { fontSize: 34 },
    logoText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#7C5CFF',
        letterSpacing: 3,
    },
    logoSub: {
        fontSize: 12,
        color: '#5C5580',
        letterSpacing: 4,
        marginTop: 4,
    },
    form: { gap: 12 },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#A89FD0',
        letterSpacing: 1.5,
    },
    input: {
        backgroundColor: '#1A1A26',
        borderWidth: 1.5,
        borderColor: 'rgba(124,92,255,0.18)',
        borderRadius: 8,
        padding: 14,
        color: '#F0EEFF',
        fontSize: 15,
    },
    btnPrimary: {
        backgroundColor: '#7C5CFF',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        marginTop: 8,
    },
    btnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 2,
    },
    registerLink: { marginTop: 12, alignItems: 'center' },
    linkText: {
        color: '#5C5580',
        fontSize: 13,
        textAlign: 'center',
    },
    linkPurple: {
        color: '#7C5CFF',
        fontWeight: 'bold',
    },
});