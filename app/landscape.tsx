import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function LandscapeRoute() {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <Text style={styles.eyebrow}>EXPECTED: LANDSCAPE-RIGHT</Text>
      <Text style={styles.title}>Landscape route</Text>
      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Return to portrait</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, backgroundColor: "#0b1020" },
  eyebrow: { color: "#78a6ff", fontSize: 12, fontWeight: "800", letterSpacing: 1.4 },
  title: { marginTop: 12, color: "white", fontSize: 38, fontWeight: "800" },
  button: { marginTop: 28, minHeight: 50, borderRadius: 14, paddingHorizontal: 22, alignItems: "center", justifyContent: "center", backgroundColor: "#3977f6" },
  buttonText: { color: "white", fontSize: 16, fontWeight: "700" }
});
