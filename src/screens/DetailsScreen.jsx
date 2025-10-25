import { View, Text, StyleSheet, ScrollView } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useSelector } from "react-redux"
import { colors } from "../styles/colors"

export default function DetailsScreen({ route }) {
  const selectedUser = useSelector((state) => state.user.selectedUser)
  const user = route?.params?.user || selectedUser

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>No user data available</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Information</Text>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Name</Text>
              <Text style={styles.value}>{user.name}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Username</Text>
              <Text style={styles.value}>{user.username}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>{user.email}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Phone</Text>
              <Text style={styles.value}>{user.phone}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Website</Text>
              <Text style={styles.value}>{user.website}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Company</Text>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Company Name</Text>
              <Text style={styles.value}>{user.company?.name}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Catch Phrase</Text>
              <Text style={styles.value}>{user.company?.catchPhrase}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Address</Text>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Street</Text>
              <Text style={styles.value}>{user.address?.street}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>City</Text>
              <Text style={styles.value}>{user.address?.city}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Zip Code</Text>
              <Text style={styles.value}>{user.address?.zipcode}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 15,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 15,
  },
  detailRow: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: "600",
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    color: colors.text,
    fontWeight: "500",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: colors.error,
    fontSize: 16,
  },
})
