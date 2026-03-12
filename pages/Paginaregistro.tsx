import React from "react";
import { ScrollView, StyleSheet, Dimensions } from 'react-native';
import Registro from '../Componentes/Registro';

const { height } = Dimensions.get('window');

const PaginaRegistro = ({ navigation }: any) => {  
    return(
        <ScrollView 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
        >
            <Registro navigation={navigation} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        minHeight: height,
    },
});

export default PaginaRegistro;