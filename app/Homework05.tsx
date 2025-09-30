import React from "react";
import { SectionList, StyleSheet, Text, View } from "react-native";

type Item = { id: string; name: string };
type SectionData = { title: string; data: Item[] };

const SECTIONS: SectionData[] = [
  {
    title: "Điện thoại",
    data: [
      { id: "p1", name: "iPhone" },
      { id: "p2", name: "Samsung Galaxy" },
      { id: "p3", name: "Google Pixel" },
    ],
  },
  {
    title: "Laptop",
    data: [
      { id: "l1", name: "MacBook Pro" },
      { id: "l2", name: "Dell XPS" },
      { id: "l3", name: "Lenovo ThinkPad" },
    ],
  },
  {
    title: "Máy tính bảng",
    data: [
      { id: "t1", name: "iPad Pro" },
      { id: "t2", name: "Samsung Galaxy Tab" },
      { id: "t3", name: "Microsoft Surface" },
    ],
  },
];

export default function Homework05() {
  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.card}>
      <Text style={styles.cardText}>{item.name}</Text>
    </View>
  );

  const renderSectionHeader = ({ section }: { section: SectionData }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={SECTIONS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
        SectionSeparatorComponent={() => <View style={{ height: 12 }} />}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        stickySectionHeadersEnabled={false}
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
  listContent: {
    paddingBottom: 24,
  },
  // Header xám, chữ đậm
  sectionHeader: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  // Item card trắng bo góc
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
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
});
