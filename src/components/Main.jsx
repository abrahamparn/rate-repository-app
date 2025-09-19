import React from "react";
import Constants from "expo-constants";
import { Text, StyleSheet, View, ScrollView } from "react-native";
import RepositoryList from "./RepositoryList";
import AppBar from "./AppBar";
import SignIn from "./SignIn";
import { Route, Routes, Navigate } from "react-router-native";
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    flexShrink: 1,
  },
});
const Main = () => {
  return (
    <View style={styles.container}>
      <AppBar appbarTitle={"Repositories"} />
      {/* <RepositoryList /> */}
      <Routes>
        <Route path="/" element={<RepositoryList />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </View>
  );
};

export default Main;
