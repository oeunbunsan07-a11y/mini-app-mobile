import { AuthGuard } from "@/components/guard/auth-guard";
import { LoadingProvider } from "@/contexts/loading-context";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { View } from "react-native";
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


export default function RootLayout() {
  // const queryClient = new QueryClient();
  useFonts({
    k1: require("@/assets/fonts/KantumruyPro-Regular.ttf"),
    k2: require("@/assets/fonts/Siemreap-Regular.ttf"),
  });
  return <>
    <SafeAreaProvider>
      {/* <QueryClientProvider client={queryClient}> */}
        <PaperProvider>
            <AuthGuard>
          <LoadingProvider>
              <SafeAreaView style={{ flex: 1 }}>
                <View style={{ flex: 1 }}>
                  <Stack
                    screenOptions={{
                      headerShown: true,
                      contentStyle: {
                        backgroundColor: "white",
                        padding: 16
                      }
                    }}
                  />
                </View>
              </SafeAreaView>
          </LoadingProvider>
            </AuthGuard>
        </PaperProvider>
      {/* </QueryClientProvider> */}
    </SafeAreaProvider>
  </>
}
