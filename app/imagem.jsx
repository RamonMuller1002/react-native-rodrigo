import { Text, View, Image, StyleSheet, ScrollView } from "react-native";
import { Link } from "expo-router";
import GATO1 from '../assets/images/GATO1.jpg'

export default function Imagem() {
  return (
    <ScrollView>
    <View style={styles.view}>
        <Link href="/about" style={styles.text}>
        <Text>Hollow Knight</Text>
        <Image source={GATO1} style={styles.GATO1}></Image>
          <Text>Ir para a página About</Text>
        </Link>
      </View>
    </ScrollView>

);

}


const styles = StyleSheet.create({
  view: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#001773',
    fontFamily: 'Times New Roman',

  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    justifySelf: 'center',
    alignSelf: 'center',
    textAlignVertical: 'center',

    textAlign: 'justify',

    backgroundColor: '#001773',

  },
  text: {
    margin: 100,
    backgroundColor: 'red',
    color: 'white',
    padding: 10
  },

    GATO1: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginTop: 20,
    marginBottom: 20,
    }




})