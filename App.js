import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header / Cover */}
        <View style={styles.header}>
          <Image
            source={require("./assets/cover.jpg")}
            style={styles.cover}
          />
          <Image
            source={require("./assets/profile.jpg")}
            style={styles.avatar}
          />
        </View>

        {/* Name */}
        <Text style={styles.name}>Sok Sao</Text>

        {/* Preferences */}
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.chipsContainer}>
          {["Natural", "Temple", "Mountain & Waterfall", "Sea & River"].map(
            (item) => (
              <View key={item} style={styles.chip}>
                <Text style={styles.chipText}>{item}</Text>
              </View>
            )
          )}
        </View>

        {/* Favorites */}
        <Text style={styles.sectionTitle}>Favorites</Text>
        <View style={styles.favorites}>
          <FavoriteCard
            title="National Museum"
            image={require("./assets/museum.jpg")}
          />
          <FavoriteCard
            title="Independence Monument"
            image={require("./assets/mounment.jpg")}
          />
          <FavoriteCard
            title="Central Market"
            image={require("./assets/market.jpg")}
          />
        </View>
      </ScrollView>

      {/* Bottom Tab */}
      <View style={styles.bottomTab}>
        <Ionicons name="home" size={24} color="#999" />
        <Ionicons name="map" size={24} color="#999" />
        <Ionicons name="search" size={24} color="#999" />
        <Ionicons name="person" size={24} color="#2ecc71" />
        <Ionicons name="ellipsis-horizontal" size={24} color="#999" />
      </View>

      <StatusBar style="dark" />
    </View>
  );
}

function FavoriteCard({ title, image }) {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.cardImage} />
      <Text style={styles.cardText}>{title}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    position: "relative",
  },

  cover: {
    width: "100%",
    height: 200,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#fff",
    position: "absolute",
    bottom: -60,
    alignSelf: "center",
  },

  name: {
    marginTop: 70,
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  sectionTitle: {
    marginTop: 24,
    marginLeft: 16,
    fontSize: 18,
    fontWeight: "600",
  },

  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    marginTop: 10,
  },

  chip: {
    backgroundColor: "#eee",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },

  chipText: {
    fontSize: 14,
  },

  favorites: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: 12,
  },

  card: {
    marginRight: 12,
    width: 120,
  },

  cardImage: {
    width: "100%",
    height: 90,
    borderRadius: 12,
  },

  cardText: {
    marginTop: 6,
    fontSize: 13,
    textAlign: "center",
  },

  bottomTab: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
});

