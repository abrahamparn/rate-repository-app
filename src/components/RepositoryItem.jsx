import React from "react";
import { Text, View, StyleSheet, Image } from "react-native";

// Helper function to format large numbers
// This logic should ideally live in a separate 'utils' file in a real project.
const formatCount = (num) => {
  if (num >= 1000) {
    //Divide by 1000, keep one decimal place, and add 'k'
    return (num / 1000).toFixed(1) + "k";
  }
  // Return the number as is if less than 1000
  return num;
};

const RepositoryItem = ({ item }) => {
  // Destructuring props is cleaner
  // console.log(item); // Keep for debugging if needed

  return (
    <View style={styles.container}>
      {/* Top section: Avatar, Name, Desc, Language */}
      <View style={styles.topContainer}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: item.ownerAvatarUrl }} style={styles.avatar} />
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.fullNameText}>{item.fullName}</Text>
          <Text style={styles.descriptionText}>{item.description}</Text>
          <View style={styles.languageContainer}>
            <Text style={styles.languageText}>{item.language}</Text>
          </View>
        </View>
      </View>

      {/* Bottom section: Stats */}
      <View style={styles.statsContainer}>
        <StatItem value={formatCount(item.stargazersCount)} label="Stars" />
        <StatItem value={formatCount(item.forksCount)} label="Forks" />
        <StatItem value={formatCount(item.reviewCount)} label="Reviews" />
        <StatItem value={formatCount(item.ratingAverage)} label="Rating" />
      </View>
    </View>
  );
};

// A small, reusable internal component for stats.
// This keeps the main component cleaner.
const StatItem = ({ value, label }) => (
  <View style={styles.statItem}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

// Define styles *outside* the component function.
// This prevents them from being recalculated on every render, which is a key performance optimization.
const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "white", // Added background color to match the "card" look
    // Add separation styles if this is in a FlatList, e.g.:
    // borderBottomWidth: 1,
    // borderBottomColor: '#e1e4e8',
  },
  // Top Section
  topContainer: {
    flexDirection: "row",
    display: "flex",
    marginBottom: 15, // Added space between top info and bottom stats
  },
  avatarContainer: {
    flexGrow: 0,
    marginRight: 15, // Use margin/padding for spacing, not 'gap' (gap has inconsistent support)
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 5,
  },
  infoContainer: {
    flexGrow: 1,
    flexShrink: 1, // Important for text wrapping
    display: "flex",
    flexDirection: "column",
  },
  fullNameText: {
    fontWeight: "bold", // 'bold' is more standard than '900'
    fontSize: 18,
    marginBottom: 5,
  },
  descriptionText: {
    color: "#586069", // A standard dark grey for secondary text
    marginBottom: 8,
  },
  languageContainer: {
    flexDirection: "row", // Ensures the badge wraps its content
  },
  languageText: {
    backgroundColor: "#0366d6", // GitHub-like blue
    color: "white",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    overflow: "hidden", // Ensures borderRadius clips the background
    alignSelf: "flex-start", // Crucial to make the badge "shrink-wrap"
  },
  // Bottom Stats Section
  statsContainer: {
    flexDirection: "row",
    display: "flex",
    justifyContent: "space-around", // Distributes stats evenly
  },
  statItem: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
  },
  statValue: {
    fontWeight: "bold",
    fontSize: 16,
  },
  statLabel: {
    color: "#586069",
    fontSize: 14,
  },
});

export default RepositoryItem;
