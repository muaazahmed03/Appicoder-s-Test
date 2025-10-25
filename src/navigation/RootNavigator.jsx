import { useSelector } from "react-redux"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import LoginScreen from "../screens/LoginScreen"
import HomeScreen from "../screens/HomeScreen"
import DetailsScreen from "../screens/DetailsScreen"

const Stack = createNativeStackNavigator()

export default function RootNavigator() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {!isAuthenticated ? (
        <Stack.Screen name="Login" component={LoginScreen} options={{ animationEnabled: false }} />
      ) : (
        <>
          <Stack.Screen name="Home" component={HomeScreen} options={{ animationEnabled: false }} />
          <Stack.Screen
            name="Details"
            component={DetailsScreen}
            options={{
              headerShown: true,
              headerTitle: "User Details",
              headerStyle: {
                backgroundColor: "#E63946",
              },
              headerTintColor: "#fff",
              headerTitleStyle: {
                fontWeight: "bold",
              },
            }}
          />
        </>
      )}
    </Stack.Navigator>
  )
}
