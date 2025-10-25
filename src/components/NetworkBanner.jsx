import { View, Text, StyleSheet } from "react-native"
import { useNetworkStatus } from "../hooks/useNetworkStatus"
import { colors } from "../styles/colors"

export default function NetworkBanner() {
  const isOnline = useNetworkStatus()

  if (isOnline) {
    return null
  }

  return (
    <View style={styles.banner}>
      <Text style={styles.bannerText}>Offline</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.error,
    paddingVertical: 10,
    paddingHorizontal: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  bannerText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
})
