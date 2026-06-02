import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Pressable } from 'react-native';
import { saveUser } from '../../data/userDB';

const RegisterScreen = ({ navigation }) => {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = () => {
        if (!nombre || !correo || !password) {
            Alert.alert('Error', 'Todos los campos son obligatorios');
            return;
        }

        if (password.length < 7) {
            Alert.alert('Error', 'La contraseña debe tener mínimo 7 caracteres');
            return;
        }

        const ok = saveUser(nombre, correo, password);

        if (!ok) {
            Alert.alert('Error', 'Ya existe un usuario con ese correo');
            return;
        }

        Alert.alert('Registro exitoso', 'Ahora puedes iniciar sesión', [
            {
                text: 'Ir a Login',
                onPress: () => navigation.navigate('Login'),
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.logoWrap}>
                <View style={styles.logoBox}>
                    <Text style={styles.logoIcon}>👤</Text>
                </View>
                <Text style={styles.logoText}>REGISTRO</Text>
                <Text style={styles.logoSub}>CREA TU CUENTA</Text>
            </View>

            <View style={styles.form}>
                <Text style={styles.label}>NOMBRE</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Escribe tu nombre"
                    placeholderTextColor="#5C5580"
                    value={nombre}
                    onChangeText={setNombre}
                />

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
                    placeholder="Mín. 7 caracteres"
                    placeholderTextColor="#5C5580"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity style={styles.btnPrimary} onPress={handleRegister}>
                    <Text style={styles.btnText}>REGISTRARSE</Text>
                </TouchableOpacity>

                <View style={styles.loginLink}>
                    <Pressable onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.linkText}>
                            ¿Ya tienes cuenta? <Text style={styles.linkPurple}>Inicia sesión</Text>
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
};

export default RegisterScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0F',
        padding: 24,
        justifyContent: 'center',
    },
    logoWrap: {
        alignItems: 'center',
        marginBottom: 36,
    },
    logoBox: {
        width: 72,
        height: 72,
        backgroundColor: '#1A1A26',
        borderRadius: 36,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(124,92,255,0.3)',
    },
    logoIcon: { fontSize: 34 },
    logoText: {
        fontSize: 28,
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
    loginLink: { marginTop: 12, alignItems: 'center' },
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