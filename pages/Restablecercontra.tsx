import React from "react";
import { ScrollView, StyleSheet, Dimensions } from 'react-native';
import Restablecercon from '../Componentes/Restablecercon';

const { height } = Dimensions.get('window');

const PaginaRestablecer = ({ navigation }: any) => {  
    return(
        <ScrollView 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
        >
            <Restablecercon navigation={navigation} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        minHeight: height,
    },
});

export default PaginaRestablecer;