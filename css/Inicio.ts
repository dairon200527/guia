import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F1E8',
    },
    header: {
        backgroundColor: '#2D9F5F',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        height: 450,   
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: 200,
        height: 270,
        borderRadius: 20,
        backgroundColor: 'white',
    },
    botonsection: {
        flex: 1,
        paddingHorizontal: 40,
        paddingTop: 40,   
        alignItems: 'center',
    },
    botonTexto: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 30,
    },
    boton: {
        width: '100%',
        marginTop: 15,
        backgroundColor: '#2D9F5F',
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
    },
    botonTextoWhite: {
        fontSize: 18,
        fontWeight: '600',
        color: 'white',
    },
    botonOutline: {
        width: '100%',
        marginTop: 15,
        backgroundColor: 'white',
        paddingVertical: 16,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: '#333',
        alignItems: 'center',
    },
    botonTextoOutline: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
});

export default styles;