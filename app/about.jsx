import { Text, View, Image, StyleSheet, ScrollView } from "react-native";
import { Link } from "expo-router";
import GATO1 from '../assets/images/GATO1.jpg'

export default function About() {
  return (
    <ScrollView>

    <View style={styles.view}>

      <Image source={GATO1} style={styles.GATO1}></Image>
      <Text style={{width: 300, textAlign: 'justify' }}>Gatos pretos são os gatos mais bonitos que existem, só não aprontam mais que os gatos laranjas, mas compensam em beleza</Text>

        <Link href="/" style={styles.text}>
        <Text>Ir para a página index</Text>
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
    fontFamily: 'Times New Roman',
    margin: 100,
    backgroundColor: 'red',
    color: 'white',
    padding: 10
  },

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