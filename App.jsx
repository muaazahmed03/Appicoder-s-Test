import { Provider } from "react-redux"
import { NavigationContainer } from "@react-navigation/native"
import { SafeAreaProvider } from "react-native-safe-area-context"
import store from "./src/redux/store"
import RootNavigator from "./src/navigation/RootNavigator"
import NetworkBanner from "./src/components/NetworkBanner"

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <NetworkBanner />
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  )
}
