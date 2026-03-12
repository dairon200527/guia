import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PaginaInicio from '../pages/PaginaInicio';
import PaginaLogin from '../pages/Paginalogin';
import PaginaRegistro from '../pages/Paginaregistro';
import Restablecercontra from '../pages/Restablecercontra';
import Pagenewregistro from '../pages/PaginaNewregistro';
import Principal from '../pages/Principal';
import PaginaBienvenida from '../pages/PaginaBienvenida';
import PaginaNoticias from '../pages/PaginaNoticias';
import PaginaPrestamos from '../pages/PaginaPrestamos';
import PaginaCarnet from '../pages/PaginaCarnet';

const Stack = createNativeStackNavigator();

function NavigacionApp() {
  return (
    <View style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="PaginaInicio"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: 'transparent' }
          }}
        >
          <Stack.Screen name="PaginaInicio" component={PaginaInicio} />
          <Stack.Screen name="PaginaLogin" component={PaginaLogin} />
          <Stack.Screen name="PaginaRegistro" component={PaginaRegistro} />

          <Stack.Screen name="Restablecercontra" component={Restablecercontra} />
          <Stack.Screen name="Pagenewregistro" component={Pagenewregistro} />

          <Stack.Screen name="Principal" component={Principal} />
          <Stack.Screen name="PaginaBienvenida" component={PaginaBienvenida} />
          <Stack.Screen name="PaginaNoticias" component={PaginaNoticias} />

          <Stack.Screen name="PaginaPrestamos" component={PaginaPrestamos} />
          <Stack.Screen name="PaginaCarnet" component={PaginaCarnet} />


        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
});

export default NavigacionApp;
