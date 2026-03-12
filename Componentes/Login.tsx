import React from "react";
import { View, Text, TouchableOpacity, Image, TextInput } from 'react-native';
import styles from '../css/Login.ts'; // Asegúrate de crear este archivo

const Login = ({ navigation }: any) => {
    return (
        <View style={styles.containerlogin}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('PaginaInicio')}>
                <Text style={styles.backText}> Atrás </Text>
            </TouchableOpacity>

            <Text style={styles.Textologin}>¡Bienvenido {'\n'} de nuevo!</Text>

            <Image
                style={styles.logologin}
                source={require('../img/logocenicard.png')}
            />

            <View style={styles.formContainer}>
                
                
                <Text style={styles.inputLabel}>Documento</Text>
                <TextInput 
                    style={styles.input}
                    placeholderTextColor="#8B9F8F"
                />

                <Text style={styles.inputLabel}>Contraseña</Text>
                <TextInput 
                    style={styles.input}
                    placeholderTextColor="#8B9F8F"
                    secureTextEntry={true}
                />

                <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('PaginaBienvenida')}>
                    <Text style={styles.loginButtonText}>INGRESAR</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('Restablecercontra')}>
                    <Text style={styles.forgotPassword}>¿Olvidaste la{'\n'}contraseña?</Text>
                </TouchableOpacity>
            </View>

           
        </View>
    );
};

export default Login;

