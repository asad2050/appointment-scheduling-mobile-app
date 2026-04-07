import { ScrollView, Text, View, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useStore } from "../../store/useStore";
import ProviderCard from "../../components/ProviderCard";

export default function Home() {
  const router = useRouter();
  const providers = useStore((state) => state.providers);
  const categories = useStore((state) => state.categories);
  const selectedCategory = useStore((state) => state.selectedCategory);
  const setSelectedCategory = useStore((state) => state.setSelectedCategory);
  const user = useStore((state) => state.user);

  const filtered =
    selectedCategory === "All"
      ? providers
      : providers.filter((p) => p.category === selectedCategory);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.name || "Guest"}!</Text>
        <Text style={styles.title}>Book your next appointment</Text>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Find trusted providers</Text>
        <Text style={styles.bannerSubtitle}>Reserve a slot in seconds.</Text>
      </View>

      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Pressable
            onPress={() => setSelectedCategory("All")}
            style={[
              styles.categoryChip,
              selectedCategory === "All" && styles.categoryChipActive,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === "All" && styles.categoryTextActive,
              ]}
            >
              All
            </Text>
          </Pressable>

          {categories.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.categoryChip,
                selectedCategory === cat && styles.categoryChipActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Providers</Text>
          <Pressable onPress={() => {}}>
            <Text style={styles.seeAll}>See All</Text>
          </Pressable>
        </View>

        {filtered.map((provider) => (
          <ProviderCard key={provider.id} provider={provider} />
        ))}

        {filtered.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No providers found in this category.</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    padding: 16,
    paddingTop: 8,
  },
  greeting: {
    fontSize: 16,
    color: "#6B7280",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    marginTop: 4,
  },
  banner: {
    backgroundColor: "#111827",
    margin: 16,
    padding: 20,
    borderRadius: 20,
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  bannerSubtitle: {
    color: "#D1D5DB",
    marginTop: 6,
  },
  categoriesContainer: {
    paddingLeft: 16,
    marginBottom: 24,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: "#fff",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  categoryChipActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  categoryText: {
    color: "#374151",
    fontWeight: "600",
  },
  categoryTextActive: {
    color: "#fff",
  },
  section: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  seeAll: {
    color: "#2563EB",
    fontWeight: "600",
  },
  emptyState: {
    padding: 32,
    alignItems: "center",
  },
  emptyStateText: {
    color: "#6B7280",
    textAlign: "center",
  },
});
