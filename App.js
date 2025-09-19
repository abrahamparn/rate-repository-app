import { StyleSheet, Text, View, Pressable, Alert } from "react-native";
import { useState } from "react";
import Main from "./src/components/Main";
import Constants from "expo-constants";
import { NativeRouter } from "react-router-native";
import { StatusBar } from "expo-status-bar";
import "./global.css";
export default function App() {
  const [data, setData] = useState(0);
  console.log("HAIH HAI THERE");
  const alert = () => {
    Alert.alert("you pressed the text!");
  };

  return (
    <View>
      <NativeRouter>
        <Main />
      </NativeRouter>
      <StatusBar style="auto" />
    </View>
  );
}
