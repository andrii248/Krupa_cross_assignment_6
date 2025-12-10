// Trip card component for Trips list
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  BG_COLOR,
  BORDER_COLOR,
  MUTED_TEXT,
  PRIMARY_BLUE,
  PRIMARY_TEXT,
} from "../theme/colors";

type TripCardProps = {
  item: { id: number; title: string; body: string };
  onPress: (id: number) => void;
};

export function TripCard({ item, onPress }: TripCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      // Call handler with item.id
      onPress={() => onPress(item.id)}
    >
      <View style={styles.iconContainer}>
        <Ionicons name="map-outline" size={24} color={PRIMARY_BLUE} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {item.body}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
    backgroundColor: BG_COLOR,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: BG_COLOR,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: PRIMARY_TEXT,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: MUTED_TEXT,
    lineHeight: 20,
  },
});
