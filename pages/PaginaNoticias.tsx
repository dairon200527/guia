import React from "react";
import { View, StyleSheet } from 'react-native';
import Noticias from '../Componentes/Noticias';

const PaginaNoticias = ({ navigation }: any) => {  
  return (
    <View style={styles.container}>
      <Noticias navigation={navigation} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default PaginaNoticias;