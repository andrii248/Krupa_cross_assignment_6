import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BG_COLOR, MUTED_TEXT, PRIMARY_TEXT } from "../../theme/colors";

type TripDetailsProps = {
  route: { params?: { itemId?: number } };
};

// Trip details screen navigated from Trips list
export function TripDetails({ route }: TripDetailsProps) {
  const { itemId } = route.params ?? {};

  if (!itemId) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No trip selected</Text>
        <Text style={styles.details}>Trip details are not available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trip #{itemId}</Text>
      <Text style={styles.details}>Trip details.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: BG_COLOR,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: PRIMARY_TEXT,
    marginBottom: 16,
  },
  details: {
    fontSize: 16,
    color: MUTED_TEXT,
    lineHeight: 24,
  },
});
