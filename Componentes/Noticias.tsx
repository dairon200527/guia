import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  Linking, 
  ActivityIndicator 
} from 'react-native';

import styles from '../css/Noticias.ts';
import Barranav from '../Componentes/Barranav.tsx';

const Noticias = ({ navigation }: any) => {

  const [noticias, setNoticias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 👉 manejar errores por cada imagen
  const [imgErrors, setImgErrors] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    fetch('https://api.rss2json.com/v1/api.json?rss_url=https://comunicaciongraficasena.blogspot.com/feeds/posts/default?alt=rss')
      .then(res => res.json())
      .then(data => {
        setNoticias(data.items || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <View style={styles.containernNoticias}>

      <Text style={styles.Titulo}>Noticias</Text>

      <View style={styles.noticias}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        >

          {loading && <ActivityIndicator size="large" color="#1b8f4d" />}

          {noticias.map((item, index) => (
            <View key={index} style={styles.cardNoticia}>

              <Image 
                source={{ 
                  uri: !imgErrors[index] && item.thumbnail
                    ? item.thumbnail.replace(/\/s\d+-c/, '/s1080')
                    : 'https://i.imgur.com/GU6M6bZ.png'
                }}
                style={styles.imagenNoticia}
                resizeMode="cover"
                onError={() =>
                  setImgErrors(prev => ({ ...prev, [index]: true }))
                }
              />

              <View style={styles.contenidoNoticia}>
                <Text style={styles.tituloNoticia}>
                  {item.title}
                </Text>

                <Text style={styles.textoNoticia} numberOfLines={4}>
                  {item.description
                    ? item.description.replace(/(<([^>]+)>)/gi, '')
                    : 'Sin descripción disponible'}
                </Text>

                <TouchableOpacity 
                  onPress={() => Linking.openURL(item.link)}
                >
                  <Text style={styles.linkNoticia}>
                    Ver noticia completa
                  </Text>
                </TouchableOpacity>
              </View>

            </View>
          ))}

        </ScrollView>
      </View>

      <Barranav navigation={navigation} />
    </View>
  );
};

export default Noticias;