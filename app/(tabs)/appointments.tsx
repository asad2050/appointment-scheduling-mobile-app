import { ScrollView, Text, View, Pressable, StyleSheet } from "react-native";
import { useStore } from "../../store/useStore";

export default function Appointments() {
  const appointments = useStore((state) => state.appointments);
  const cancelAppointment = useStore((state) => state.cancelAppointment);
  const providers = useStore((state) => state.providers);

  const getProviderName = (id: string) => {
    return providers.find((p) => p.id === id)?.name || "Unknown Provider";
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Appointments</Text>
      </View>

      <View style={styles.list}>
        {appointments.map((appointment) => (
          <View key={appointment.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.providerName}>
                  {getProviderName(appointment.providerId)}
                </Text>
                <Text style={styles.dateTime}>
                  {appointment.date} at {appointment.time}
                </Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  appointment.status === "cancelled" && styles.statusBadgeCancelled,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    appointment.status === "cancelled" && styles.statusTextCancelled,
                  ]}
                >
                  {appointment.status.toUpperCase()}
                </Text>
              </View>
            </View>

            {appointment.status === "booked" && (
              <Pressable
                onPress={() => cancelAppointment(appointment.id)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelButtonText}>Cancel Appointment</Text>
              </Pressable>
            )}
          </View>
        ))}

        {appointments.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>No appointments yet</Text>
            <Text style={styles.emptyStateText}>
              Book your first appointment to see it here.
            </Text>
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
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
  },
  list: {
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  providerName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  dateTime: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: "#DEF7EC",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusBadgeCancelled: {
    backgroundColor: "#FDE8E8",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#03543F",
  },
  statusTextCancelled: {
    color: "#9B1C1C",
  },
  cancelButton: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 16,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#EF4444",
    fontWeight: "600",
  },
  emptyState: {
    marginTop: 32,
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 32,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  emptyStateText: {
    color: "#6B7280",
    textAlign: "center",
  },
});
