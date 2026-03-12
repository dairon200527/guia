import React from "react";
import { ScrollView, StyleSheet, Dimensions } from 'react-native';
import Inicio from '../Componentes/Inicio';


const { height } = Dimensions.get('window');

const PaginaInicio = ({ navigation }: any) => {  
    return(
        <ScrollView style={styles.scrollContainer}>
            <Inicio navigation={navigation} />

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        minHeight: height,
    },
});

export default PaginaInicio;