import React, { useState } from "react";
import { SafeAreaView, Text, Pressable, View, Image, StyleSheet } from "react-native";

import { greet } from "./src/greet";
import { colors } from "./src/colors";

export default function App() {
  const [name, setName] = useState("Metro");

  return (
    <SafeAreaView style={styles.page}>
      <Text style={styles.title}>Metro Bundler: Visual Demo</Text>

      {/* Asset example: Metro bundles this image */}
      <Image source={require("./assets/icon.png")} style={styles.icon} />

      <Text style={styles.text}>{greet(name)}</Text>

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={() => setName("React Native")}>
          <Text style={styles.buttonText}>Change Name</Text>
        </Pressable>

        <Pressable style={styles.dangerButton} onPress={() => setName("Metro")}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>

      <Text style={styles.note}>
        Now edit any file and watch Metro rebuild the bundle in the terminal.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 18, gap: 12 },
  title: { fontSize: 24, fontWeight: "700", color: colors.text },
  text: { fontSize: 18, color: colors.text },
  icon: { width: 64, height: 64, borderRadius: 16 },
  row: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  dangerButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: colors.danger,
  },
  buttonText: { color: "white", fontWeight: "600" },
  note: { opacity: 0.7, marginTop: 10 },
});
