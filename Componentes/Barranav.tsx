import React from "react";
import { View, TouchableOpacity } from 'react-native';
import { useNavigationState } from '@react-navigation/native';
import Ionicons from '@react-native-vector-icons/ionicons';
import styles from '../css/Barranav';

const Barranav = ({ navigation }: any) => {
  const currentRoute = useNavigationState(state => 
    state?.routes[state.index]?.name
  );

  return (
    <View style={styles.navBar}>

      <TouchableOpacity onPress={() => navigation.navigate('PaginaBienvenida')}>
        {currentRoute === 'PaginaBienvenida' ? (
          <View style={styles.activeTab}>
            <Ionicons name="home" size={30} style={styles.navIconActive} />
          </View>
        ) : (
          <Ionicons name="home-outline" size={26} style={styles.navIcon} />
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('PaginaPrestamos')}>
        {currentRoute === 'PaginaPrestamos' ? (
          <View style={styles.activeTab}>
            <Ionicons name="people" size={40} style={styles.navIconActive} />
          </View>
        ) : (
          <Ionicons name="people-outline" size={26} style={styles.navIcon} />
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('PaginaCarnet')}>
        {currentRoute === 'PaginaCarnet' ? (
          <View style={styles.activeTab}>
            <Ionicons name="card" size={40} style={styles.navIconActive} />
          </View>
        ) : (
          <Ionicons name="card-outline" size={26} style={styles.navIcon} />
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('PaginaLogin')}>
        {currentRoute === 'PaginaLogin' ? (
          <View style={styles.activeTab}>
            <Ionicons name="log-out" size={40} style={styles.navIconActive} />
          </View>
        ) : (
          <Ionicons name="log-out-outline" size={26} style={styles.navIcon} />
        )}
      </TouchableOpacity>

    </View>
  )
}

export default Barranav;