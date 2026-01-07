import React, { useMemo, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { greet } from "../../src/greet";
import { colors } from "../../src/theme";

export default function HomeScreen() {
  const [name, setName] = useState("Metro");
  const [count, setCount] = useState(0);

  // Derived data (so you can edit code and instantly see changes)
  const message = useMemo(() => greet(name, count), [name, count]);

  return (
    <View style={styles.page}>
      <Text style={styles.title}>🚇 Metro Visualizer</Text>

      {/* Metro bundles this asset */}
      <Image source={require("../../assets/icon.png")} style={styles.icon} />

      <View style={styles.card}>
        <Text style={styles.label}>Live message (from src/greet.ts):</Text>
        <Text style={styles.message}>{message}</Text>
      </View>

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={() => setCount((c) => c + 1)}>
          <Text style={styles.buttonText}>+ Count</Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() => setName((n) => (n === "Metro" ? "React Native" : "Metro"))}
        >
          <Text style={styles.buttonText}>Toggle Name</Text>
        </Pressable>

        <Pressable style={styles.danger} onPress={() => { setCount(0); setName("Metro"); }}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>

      <Text style={styles.how}>
        ✅ Now open these files and edit them while the app is running:
        {"\n"}• src/greet.ts (message changes instantly)
        {"\n"}• src/theme.ts (colors change instantly)
        {"\n"}• assets/icon.png (image changes on reload)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 18, gap: 12 },
  title: { fontSize: 26, fontWeight: "800", color: colors.text },
  icon: { width: 70, height: 70, borderRadius: 18 },

  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    backgroundColor: colors.card,
  },
  label: { opacity: 0.7, marginBottom: 6, color: colors.text },
  message: { fontSize: 18, fontWeight: "700", color: colors.text },

  row: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  danger: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.danger,
  },
  buttonText: { color: "white", fontWeight: "700" },

  how: { marginTop: 10, opacity: 0.75, lineHeight: 20, color: colors.text },
});
