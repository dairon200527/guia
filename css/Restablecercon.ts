import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    containerrestablecer: {
        flex: 1,
        backgroundColor: '#F5F1E8',
    },
    header: {
        backgroundColor: '#2D9F5F',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        paddingTop: 40,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    backButton: {
        alignSelf: 'flex-start',
        marginLeft: 17,
        marginBottom: 20,
        

    },
    backText: {
        color: 'black',
        fontSize: 16,
        fontWeight: '600',
        backgroundColor:'#F5F1E8',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 5,
    },
    botonTexto: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        marginBottom: 20,
    },
    image: {
        width: 250,
        height: 270,
        padding: 40,
        
    },
    textosection: {
        paddingHorizontal: 30,
        paddingTop: 30,
        alignItems: 'center',
    },
    textoDescripcion: {
        fontSize: 14,
        color: '#333',
        textAlign: 'center',
        marginBottom: 15,
        lineHeight: 20,
    },
    botonsection: {
        flex: 1,
        paddingHorizontal: 40,
        paddingTop: 20,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    boton: {
        width: '100%',
        marginTop: 15,
        backgroundColor: 'transparent',
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#2D9F5F',
    },
    botonTextoWhite: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2D9F5F',
    },
    botonOutline: {
        width: '70%',
        marginTop: 20,
        backgroundColor: '#2D9F5F',
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
    },
    botonTextoOutline: {
        fontSize: 16,
        fontWeight: '600',
        color: 'white',
        textTransform: 'uppercase',
    },
});

export default styles;