import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  containernNoticias: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    paddingBottom: 110,
  },

  Titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#2D9F5F',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 15,
    paddingTop: 40,
  },

  noticias: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 30,
    marginHorizontal: 20,
    padding: 15,
  },

  cardNoticia: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 15,
    elevation: 3,
  },

  imagenNoticia: {
    width: '100%',
    height: 190,
    resizeMode: 'cover',
  },

  contenidoNoticia: {
    padding: 15,
  },

  tituloNoticia: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D9F5F',
    marginBottom: 6,
  },

  textoNoticia: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },

  linkNoticia: {
    marginTop: 8,
    fontSize: 13,
    color: '#1B6EF3',
  }

});

export default styles;