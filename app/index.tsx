import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function PortraitRoute() {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <Text style={styles.eyebrow}>EXPO ORIENTATION REPRODUCTION</Text>
      <Text style={styles.title}>Portrait route</Text>
      <Text style={styles.body}>
        The next route requests landscape-right through React Native Screens.
      </Text>
      <Pressable style={styles.button} onPress={() => router.push("/landscape")}>
        <Text style={styles.buttonText}>Open landscape route</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, backgroundColor: "#0b1020" },
  eyebrow: { color: "#78a6ff", fontSize: 12, fontWeight: "800", letterSpacing: 1.4 },
  title: { marginTop: 12, color: "white", fontSize: 38, fontWeight: "800" },
  body: { marginTop: 12, maxWidth: 430, color: "#bdc8dc", fontSize: 17, lineHeight: 24, textAlign: "center" },
  button: { marginTop: 28, minHeight: 50, borderRadius: 14, paddingHorizontal: 22, alignItems: "center", justifyContent: "center", backgroundColor: "#3977f6" },
  buttonText: { color: "white", fontSize: 16, fontWeight: "700" }
});
