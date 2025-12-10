import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BORDER_COLOR, MUTED_TEXT, PRIMARY_TEXT } from "../../theme/colors";

type Props = {
  route?: { params?: { user?: string } };
};

// This screen represents the account / settings view
export function Profile({ route }: Props) {
  const user = route?.params?.user ?? "Lucas Scott";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.card}>
        <Text style={styles.name}>{user}</Text>
        <Text style={styles.handle}>@lucasscott3</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.item}>Account details</Text>
        <Text style={styles.item}>Trucks</Text>
        <Text style={styles.item}>Trailers</Text>
        <Text style={styles.item}>Notifications</Text>
        <Text style={styles.item}>Appearance</Text>
        <Text style={styles.item}>Language</Text>
        <Text style={styles.item}>Privacy & Security</Text>
        <Text style={styles.item}>Settings</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
    color: PRIMARY_TEXT,
  },
  card: {
    marginBottom: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: PRIMARY_TEXT,
  },
  handle: {
    color: MUTED_TEXT,
  },
  section: {
    borderTopWidth: 1,
    borderTopColor: BORDER_COLOR,
    paddingTop: 12,
    gap: 8,
  },
  item: {
    fontSize: 16,
  },
});
