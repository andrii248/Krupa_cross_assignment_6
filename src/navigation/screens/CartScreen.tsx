import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useThemeContext } from "../../context/ThemeContext";
import { useNavigation } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
} from "../../store/cartSlice";

const MOCK_PERMITS = [
  {
    id: "permit-il-ca-001",
    name: "Oversize permit IL → CA",
    price: 150,
  },
  {
    id: "permit-tx-nv-002",
    name: "Overweight permit TX → NV",
    price: 145,
  },
  {
    id: "permit-ny-fl-003",
    name: "Overweight permit NY → FL",
    price: 340,
  },
  {
    id: "permit-wa-or-004",
    name: "Oversize permit WA → OR",
    price: 40,
  },
  {
    id: "permit-ca-az-005",
    name: "Overweight permit CA → AZ",
    price: 105,
  },
] as const;

const getRandomPermit = () => {
  const index = Math.floor(Math.random() * MOCK_PERMITS.length);
  return MOCK_PERMITS[index];
};

export const CartScreen: React.FC = () => {
  const { colors } = useThemeContext();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Cart (permits)</Text>

      <Button
        title="Add permit"
        onPress={() => dispatch(addItem(getRandomPermit()))}
      />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={[styles.item, { backgroundColor: colors.card }]}>
            <Text style={[styles.itemText, { color: colors.text }]}>
              {item.name} — {item.quantity} x {item.price}$
            </Text>

            <View style={styles.row}>
              <TouchableOpacity
                onPress={() =>
                  dispatch(
                    updateQuantity({
                      id: item.id,
                      quantity: Math.max(1, item.quantity - 1),
                    })
                  )
                }
              >
                <Text style={[styles.smallButton, { color: colors.text }]}>
                  -
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  dispatch(
                    updateQuantity({
                      id: item.id,
                      quantity: item.quantity + 1,
                    })
                  )
                }
              >
                <Text style={[styles.smallButton, { color: colors.text }]}>
                  +
                </Text>
              </TouchableOpacity>

              <Button
                title="Remove"
                onPress={() => dispatch(removeItem(item.id))}
              />
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.mutedText }]}>
            Cart is empty
          </Text>
        }
      />

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <Text style={[styles.total, { color: colors.text }]}>
          Total: {total}$
        </Text>
        <Button title="Clear cart" onPress={() => dispatch(clearCart())} />
        <View style={{ height: 8 }} />
        <Button title="Back to Home" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  listContent: { marginTop: 16 },
  item: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  itemText: { fontSize: 16, marginBottom: 6 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  smallButton: { fontSize: 20, paddingHorizontal: 8 },
  empty: { textAlign: "center", marginTop: 24, fontSize: 16 },
  footer: {
    marginTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 12,
  },
  total: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
});
