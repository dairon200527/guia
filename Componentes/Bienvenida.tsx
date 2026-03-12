import React from "react";
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from '../css/Bienvenida.ts';
import Barranav from '../Componentes/Barranav.tsx';

const Bienvenida = ({ navigation }: any) => {
    return (
        <View style={styles.containernNoticias}>
            
            <Text style={styles.TituloBienvenida}>Bienvenido {'\n'} a CeniCard</Text>

            <Text style={styles.descripcionTexto}>
                Visita tu carnet digital, conoce las noticias del centro, accede a nuestros servicios y actualiza tus datos personales; todo en un solo aplicativo
            </Text>

            <Image
                style={styles.logologin}
                source={require('../img/logocenicard.png')}
            />

            <View style={styles.infoContainer}>
                
                
                <Text style={styles.descripcion}>Conoce las novedades del centro a través de la sección de noticias.</Text>

                <TouchableOpacity style={styles.noticiasButton} onPress={() => navigation.navigate('PaginaNoticias')}>
                    <Text style={styles.noticiasButtonText}>Noticias</Text>
                </TouchableOpacity>

            </View>

            <Barranav navigation={navigation} />
           
        </View>
    );
};

export default Bienvenida;

