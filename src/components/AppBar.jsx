import { View, StyleSheet, Text, Pressable, ScrollView } from "react-native";
import Constants from "expo-constants";
import { Link } from "react-router-native";

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight || 0,
    backgroundColor: "#24292e",
  },
  tabsRow: {
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1, // 👈 makes container at least screen width
  },
  tab: {
    width: "50%", // 👈 equal halves
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
  },
  whiteText: { color: "white", fontSize: 18, fontWeight: "700" },
});

const AppBar = ({ appbarTitle }) => (
  <View style={styles.container}>
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.tabsRow}
    >
      <Link to="/" component={Pressable} style={styles.tab}>
        <Text style={styles.whiteText}>{appbarTitle}</Text>
      </Link>
      <Link to="/sign-in" component={Pressable} style={styles.tab}>
        <Text style={styles.whiteText}>Sign-in</Text>
      </Link>
    </ScrollView>
  </View>
);

export default AppBar;
