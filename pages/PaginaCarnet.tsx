import React from "react";
import { View, StyleSheet } from 'react-native';
import Barranav from '../Componentes/Barranav';

const PaginaCarnet = ({ navigation }: any) => {  
  return (
    <View style={styles.container}>
      <Barranav navigation={navigation} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default PaginaCarnet;