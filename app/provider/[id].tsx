import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { useStore } from "../../store/useStore";

export default function ProviderDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const providers = useStore((state) => state.providers);
  const selectedSlot = useStore((state) => state.selectedSlot);
  const setSelectedSlot = useStore((state) => state.setSelectedSlot);
  const setSelectedProviderId = useStore((state) => state.setSelectedProviderId);
  const bookAppointment = useStore((state) => state.bookAppointment);

  const provider = providers.find((p) => p.id === id);

  if (!provider) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Provider not found</Text>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const handleBooking = () => {
    if (!selectedSlot) {
      alert("Please select a time slot");
      return;
    }
    setSelectedProviderId(provider.id);
    bookAppointment();
    alert("Appointment booked successfully!");
    router.push("/(tabs)/appointments");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <Image
          source={typeof provider.image === 'string' ? { uri: provider.image } : provider.image}
          style={styles.image}
        />
        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.name}>{provider.name}</Text>
              <Text style={styles.category}>{provider.category}</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>Rating: {provider.rating}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.bio}>{provider.bio}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <Text style={styles.location}>{provider.location}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Slots</Text>
            <View style={styles.slotsGrid}>
              {provider.availableSlots.map((slot) => (
                <Pressable
                  key={slot}
                  onPress={() => setSelectedSlot(slot)}
                  style={[
                    styles.slotChip,
                    selectedSlot === slot && styles.slotChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.slotText,
                      selectedSlot === slot && styles.slotTextActive,
                    ]}
                  >
                    {slot}
                  </Text>
                </Pressable>
              ))}
              {provider.availableSlots.length === 0 && (
                <Text style={styles.noSlotsText}>No slots available for today.</Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable 
          style={[styles.bookButton, !selectedSlot && styles.bookButtonDisabled]} 
          onPress={handleBooking}
          disabled={!selectedSlot}
        >
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 20,
    marginTop: -20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  name: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
  },
  category: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 4,
  },
  ratingBadge: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  ratingText: {
    fontWeight: "700",
    color: "#92400E",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  bio: {
    fontSize: 16,
    color: "#4B5563",
    lineHeight: 24,
  },
  location: {
    fontSize: 16,
    color: "#4B5563",
  },
  slotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  slotChip: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    minWidth: 100,
    alignItems: "center",
  },
  slotChipActive: {
    backgroundColor: "#2563EB",
  },
  slotText: {
    fontWeight: "600",
    color: "#374151",
  },
  slotTextActive: {
    color: "#fff",
  },
  noSlotsText: {
    color: "#6B7280",
    fontStyle: "italic",
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  bookButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  bookButtonDisabled: {
    backgroundColor: "#93C5FD",
  },
  bookButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  notFound: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  notFoundText: {
    fontSize: 18,
    color: "#6B7280",
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
