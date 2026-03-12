import React from "react";
import { ScrollView, StyleSheet, Dimensions } from 'react-native';
import Newregistro from '../Componentes/Newregistro';

const { height } = Dimensions.get('window');

const PaginaNewregistro = ({ navigation }: any) => {  
    return(
        <ScrollView 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
        >
            <Newregistro navigation={navigation} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        minHeight: height,
    },
});

export default PaginaNewregistro;