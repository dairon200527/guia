import React from "react";
import { View, Text, TouchableOpacity, Image } from 'react-native';
import  styles  from '../css/Inicio.ts';

const Inicio = ({ navigation }: any) => {
    return (
        <View style={styles.container}>
 
            <View style={styles.header}>
                <Image
                    style={styles.logo}
                    source={require('../img/logocenicard.png')}
                />
            </View>

            <View style={styles.botonsection}>
                <Text style={styles.botonTexto}>¡Bienvenido!</Text>

                <TouchableOpacity 
                    style={styles.boton}
                    onPress={() => navigation.navigate('PaginaLogin')}
                >
                    <Text style={styles.botonTextoWhite}>Iniciar sesión</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.botonOutline} onPress={() => navigation.navigate('PaginaRegistro')}>
                    <Text style={styles.botonTextoOutline}>Registrarse</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default Inicio;