import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    containerlogin: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    
},
    backButton: {
        marginTop: 40,
        marginLeft: 10,
        backgroundColor: '#2D9F5F',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    backText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    Textologin: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    formContainer: {
        backgroundColor: '#2D9F5F',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 30,
        paddingTop:150,  // espacio para el logo flotante
        alignItems: 'center',
        top: 60,
        flex: 1,
    },
    logologin: {
        width: 140,
        height: 190,
        borderRadius: 18,
        backgroundColor: '#fff',
        position: 'absolute',
        top:210,  // Ajusta este valor si lo quieres más arriba o abajo
        alignSelf: 'center',
        zIndex: 10,
        elevation: 10, // sombra Android
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
    },
    inputLabel: {
        alignSelf: 'flex-start',
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        marginLeft: 5,
    },
    input: {
        width: '100%',
        backgroundColor: '#5DB87E',
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 20,
        marginBottom: 20,
        color: 'white',
        fontSize: 16,
    },
    loginButton: {
        width: '100%',
        backgroundColor: '#F5F1E8',
        borderRadius: 25,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 15,
    },
    loginButtonText: {
        color: '#2D9F5F',
        fontSize: 16,
        fontWeight: 'bold',
    },
    forgotPassword: {
        color: 'white',
        fontSize: 14,
        textAlign: 'center',
        textDecorationLine: 'underline',
        alignItems: 'center',
    },
    cloudsContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 100,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cloudLeft: {
        position: 'relative',
        width: 100,
        height: 60,
        bottom: 0,
        left: 0,
    },
    cloudRight: {
        position: 'relative',
        width: 100,
        height: 60,
        bottom: 0,
        right: 0,
    },
    cloudCircle: {
        position: 'absolute',
        width: 55,
        height: 55,
        borderRadius: 30,
        backgroundColor: '#FFFFFF',
        bottom: 0,
    },
});

export default styles;