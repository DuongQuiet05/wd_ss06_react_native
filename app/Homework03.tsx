import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Homework03() {
  const [data, setData] = useState<string[]>([
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
  ]);

  const loadMore = () => {
    setData((prev) => [...prev, "Python", "PHP", "C#"]);
  };

  const renderItem = ({ item }: { item: string }) => (
    <View style={styles.card}>
      <Text style={styles.cardText}>{item}</Text>
    </View>
  );

  const ListHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerText}>Danh sách Khóa học</Text>
    </View>
  );

  const ListFooter = () => (
    <View style={styles.footer}>
      <TouchableOpacity
        style={styles.button}
        onPress={loadMore}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>TẢI THÊM</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item, idx) => `${item}-${idx}`}
        renderItem={renderItem}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        contentContainerStyle={{ paddingBottom: 24 }}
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
  // Header
  header: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginBottom: 12,
  },
  headerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  // Item card
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 6,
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
    fontSize: 15,
    fontWeight: "500",
    color: "#111827",
  },
  // Footer
  footer: {
    marginTop: 16,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#2196F3",
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 4,
    elevation: 2,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.5,
  },
});
