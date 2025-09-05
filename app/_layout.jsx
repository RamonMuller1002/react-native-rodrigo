import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return <Stack style={styles.stack}>
    <Stack.Screen style={styles.stack} name="index" options='{{ "Home" }}' />
    <Stack.Screen style={styles.stack} name="about" options='{{ "About" }} '/>
    <Stack.Screen style={styles.stack} name="imagem" options='{{ "Imagem" }} '/>
  </Stack>;
}

const styles = StyleSheet.create({
  stack:{
    backgroundColor: '#001773',
    fontFamily: 'Times New Roman',
  }
})
