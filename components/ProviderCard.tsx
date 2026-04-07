import { Pressable, Text, View, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Provider } from "../data/mockData";

export default function ProviderCard({ provider }: { provider: Provider }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/provider/${provider.id}`)}
      style={styles.container}
    >
      <Image
        source={typeof provider.image === 'string' ? { uri: provider.image } : provider.image}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{provider.name}</Text>
        <Text style={styles.category}>{provider.category}</Text>
        <Text style={styles.rating}>
          ⭐ {provider.rating} ({provider.reviews})
        </Text>
        <Text style={styles.location}>{provider.location}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    gap: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#eee",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  category: {
    color: "#666",
    marginTop: 4,
  },
  rating: {
    color: "#666",
    marginTop: 4,
  },
  location: {
    color: "#666",
    marginTop: 4,
  },
});
