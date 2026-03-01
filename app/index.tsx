import { useEffect } from "react";
import { useRouter } from "expo-router";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { useAppContext } from "./context/AppContext";

export default function Index() {
  const router = useRouter();
  const { profile, isLoading } = useAppContext();

  useEffect(() => {
    if (isLoading) return;

    if (profile) {
      router.replace("/(tabs)");
    } else {
      router.replace("/onboarding");
    }
  }, [profile, isLoading]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#4CAF50" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});