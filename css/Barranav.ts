import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  navBar: { 
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 85,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30,
    backgroundColor: '#d1ccb4b2',
    paddingBottom: 10,
  },

  navIcon: {
    color: '#000000',
    
  },

  navIconActive: {
    color: '#000',
  },

  activeTab: {
  width: 75,
  height: 50,
  borderRadius: 20,
  backgroundColor: '#5eb165',
  justifyContent: 'center',
  alignItems: 'center',
  transform: [{ scale: 1.05 }],
},

});

export default styles;