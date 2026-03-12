import React from "react";
import { ScrollView, StyleSheet, Dimensions } from 'react-native';
import Bienvenida from '../Componentes/Bienvenida';
import Barranav from '../Componentes/Barranav';

const { height } = Dimensions.get('window');

const PaginaBienvenida = ({ navigation }: any) => {  
    return(
        <ScrollView 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
        >
            <Bienvenida navigation={navigation} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        minHeight: height,
    },
});

export default PaginaBienvenida;