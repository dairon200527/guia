import React from "react";
import { ScrollView, StyleSheet, Dimensions } from 'react-native';
import Barranav from '../Componentes/Barranav';
import Carnet from "../Componentes/Carnet";

const { height } = Dimensions.get('window');

const Principal = ({ navigation }: any) => {  
    return(
        <ScrollView 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
        >
            <Carnet navigation={navigation} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        minHeight: height,
    },
});

export default Principal;