"use client"

import { useEffect } from "react"
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useDispatch, useSelector } from "react-redux"
import { useNavigation } from "@react-navigation/native"
import axios from "axios"
import { setLoading, setUsers, setError, setSelectedUser } from "../redux/slices/userSlice"
import { logout } from "../redux/slices/authSlice"
import { colors } from "../styles/colors"
import UserCard from "../components/UserCard"

export default function HomeScreen() {
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const { users, loading, error } = useSelector((state) => state.user)
  const email = useSelector((state) => state.auth.email)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    dispatch(setLoading(true))
    try {
      console.log("Fetching users from API...")
      const response = await axios.get("https://jsonplaceholder.typicode.com/users")
      console.log("Users fetched successfully:", response.data.length)
      dispatch(setUsers(response.data))
      dispatch(setLoading(false))
    } catch (err) {
      console.log("Error fetching users:", err.message)
      dispatch(setError("Failed to fetch users"))
      dispatch(setLoading(false))
    }
  }

  const handleUserPress = (user) => {
    dispatch(setSelectedUser(user))
    navigation.navigate("Details", { user })
  }

  const handleLogout = () => {
    dispatch(logout())
  }

  const renderUserItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleUserPress(item)} activeOpacity={0.7}>
      <UserCard user={item} />
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Users List</Text>
          <Text style={styles.headerSubtitle}>{email}</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.7}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchUsers}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={users}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          scrollEnabled={true}
        />
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.white,
  },
  headerSubtitle: {
    fontSize: 12,
    color: colors.white,
    marginTop: 4,
    opacity: 0.9,
  },
  logoutButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  logoutButtonText: {
    color: colors.primary,
    fontWeight: "bold",
    fontSize: 12,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    padding: 15,
    gap: 12,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    marginBottom: 15,
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  retryButtonText: {
    color: colors.white,
    fontWeight: "bold",
  },
})
