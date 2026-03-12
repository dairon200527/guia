import React from "react";
import { ScrollView, StyleSheet, Dimensions } from 'react-native';
import Login from '../Componentes/Login';

const { height } = Dimensions.get('window');

const PaginaLogin = ({ navigation }: any) => {  
    return(
        <ScrollView 
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
        >
            <Login navigation={navigation} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        minHeight: height,
    },
});

export default PaginaLogin;