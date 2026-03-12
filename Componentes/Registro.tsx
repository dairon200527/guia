import React from "react";
import { View, Text, TouchableOpacity, Image, TextInput } from 'react-native';
import styles from '../css/Registro.ts'; // Asegúrate de crear este archivo

const Registro = ({ navigation }: any) => {
    return (
        <View style={styles.containerlogin}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('PaginaInicio')}>
                <Text style={styles.backText}> Atrás </Text>
            </TouchableOpacity>

            <Text style={styles.Textologin}>Registrate {'\n'} ahora!</Text>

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

                <Text style={styles.inputLabel}>Codigo de usuario</Text>
                <TextInput 
                    style={styles.input}
                    placeholderTextColor="#8B9F8F"
                    secureTextEntry={true}
                />

                <TouchableOpacity style={styles.loginButton}>
                    <Text style={styles.loginButtonText}>ENVIAR</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('Pagenewregistro')}>
                    <Text style={styles.forgotPassword}>¿ya tienes una {'\n'}cuenta?</Text>
                </TouchableOpacity>
            </View>

           
        </View>
    );
};

export default Registro;

