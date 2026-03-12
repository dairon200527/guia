import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    containernNoticias: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    
},
    infoContainer: {
        backgroundColor: '#2D9F5F',
        borderRadius: 40,
        padding: 30,
        paddingTop:150,  // espacio para el logo flotante
        alignItems: 'center',
        top: 60,
        height: 450,
    },
    logologin: {
        width: 120,
        height: 170,
        borderRadius: 18,
        backgroundColor: '#fff',
        position: 'absolute',
        top:280,  // Ajusta este valor si lo quieres más arriba o abajo
        alignSelf: 'center',
        zIndex: 10,
        elevation: 10, // sombra Android
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
    },
    TituloBienvenida: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#2D9F5F',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 20,
        lineHeight: 42,
        paddingTop: 50,
    },
    descripcionTexto: {
        fontSize: 14,
        color: '#333',
        textAlign: 'center',
        paddingHorizontal: 30,
        marginBottom: 30,
        lineHeight: 20,
    },
    descripcion: {
        color: 'white',
        fontSize: 16,
        fontFamily:'Arial',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 22,
        paddingHorizontal: 20,
},
    noticiasButton: {
        backgroundColor: '#F5F1E8',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 25,
        alignItems: 'center',
        alignSelf: 'center',
},
    noticiasButtonText: {
        color: '#2D9F5F',
        fontSize: 16,
        fontWeight: 'bold',
},
});

export default styles;