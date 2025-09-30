import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Homework02() {
  const [data, setData] = useState<string[]>([]);

  const addDemo = () =>
    setData(["HTML, CSS, JavaScript", "Python", "React.js"]);

  const renderItem = ({ item }: { item: string }) => (
    <View style={styles.card}>
      <Text style={styles.cardText}>{item}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={addDemo}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>THÊM DỮ LIỆU</Text>
      </TouchableOpacity>

      <FlatList
        data={data}
        keyExtractor={(item, idx) => `${item}-${idx}`}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>Không có dữ liệu</Text>
          </View>
        }
        contentContainerStyle={[
          styles.listContent,
          data.length === 0 && { flex: 1 },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  button: {
    backgroundColor: "#2196F3",
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    marginBottom: 12,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  listContent: {
    paddingBottom: 16,
  },

  // item card trắng
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  cardText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
  },

  // empty view
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: "#9CA3AF",
    fontSize: 16,
  },
});
