import React from "react";
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from '../css/Restablecercon';

const RestablecerCon = ({ navigation }: any) => {
    return (
        <View style={styles.containerrestablecer}>

            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backText}>Atrás</Text>
                </TouchableOpacity>

                <Text style={styles.botonTexto}>¡Oh no! olvidé{'\n'}Mi contraseña</Text>
                
                <Image
                    style={styles.image}
                    source={require('../img/elweongritando.png')}
                />
            </View>

            <View style={styles.textosection}>
                <Text style={styles.textoDescripcion}>
                    No te preocupes, ¡eso le pasa hasta a los mejores!
                </Text>

                <Text style={styles.textoDescripcion}>
                    Ingresa tu correo electrónico para restablecer tu contraseña!
                </Text>
            </View>

            <View style={styles.botonsection}>
                <TouchableOpacity style={styles.boton}>
                    <Text style={styles.botonTextoWhite}>Correo electrónico</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.botonOutline}>
                    <Text style={styles.botonTextoOutline}>ENVIAR</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default RestablecerCon;