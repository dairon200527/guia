import React from "react";
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import styles from '../css/Newregistro'; 

const Newregistro = ({ navigation }: any) => {
    return (
        <View style={styles.containerlogin}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Text style={styles.backText}> Atrás </Text>
            </TouchableOpacity>

            <Text style={styles.Textologin}>Formulario {'\n'} de registro</Text>

            <View style={styles.formContainer}>
                
                <View style={styles.inputRow}>
                    <View style={styles.inputColumn}>
                        <Text style={styles.inputLabel}>Primer nombre</Text>
                        <TextInput 
                            style={styles.inputHalf}
                        />
                    </View>

                    <View style={styles.inputColumn}>
                        <Text style={styles.inputLabel}>Segundo nombre</Text>
                        <TextInput 
                            style={styles.inputHalf}
                        />
                    </View>
                </View>

                <View style={styles.inputRow}>
                    <View style={styles.inputColumn}>
                        <Text style={styles.inputLabel}>Primer apellido</Text>
                        <TextInput 
                            style={styles.inputHalf}
                        />
                    </View>

                    <View style={styles.inputColumn}>
                        <Text style={styles.inputLabel}>Segundo apellido</Text>
                        <TextInput 
                            style={styles.inputHalf}
                        />
                    </View>
                </View>

                <TouchableOpacity style={styles.loginButton}>
                    <Text style={styles.loginButtonText}>ENVIAR</Text>
                </TouchableOpacity>

            </View>

        </View>
    );
};

export default Newregistro;