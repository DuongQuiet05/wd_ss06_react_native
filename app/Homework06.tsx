import React, { useMemo, useState } from "react";
import { SectionList, StyleSheet, Text, TextInput, View } from "react-native";

type Item = { id: string; name: string };
type SectionData = { title: string; data: Item[] };

const RAW_SECTIONS: SectionData[] = [
  {
    title: "Điện thoại",
    data: [
      { id: "p1", name: "iPhone" },
      { id: "p2", name: "Samsung Galaxy" },
      { id: "p3", name: "Google Pixel" },
      { id: "p4", name: "OnePlus" },
      { id: "p5", name: "Xiaomi" },
    ],
  },
  {
    title: "Laptop",
    data: [
      { id: "l1", name: "MacBook Pro" },
      { id: "l2", name: "Dell XPS" },
      { id: "l3", name: "Lenovo ThinkPad" },
      { id: "l4", name: "HP Spectre" },
      { id: "l5", name: "Asus ZenBook" },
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

export default function Homework06() {
  const [query, setQuery] = useState("");

  const filteredSections = useMemo<SectionData[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RAW_SECTIONS;

    return RAW_SECTIONS.map((sec) => ({
      ...sec,
      data: sec.data.filter((it) => it.name.toLowerCase().includes(q)),
    })).filter((sec) => sec.data.length > 0);
  }, [query]);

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

  const ListHeader = (
    <TextInput
      placeholder="Tìm kiếm..."
      value={query}
      onChangeText={setQuery}
      style={styles.search}
      placeholderTextColor="#9CA3AF"
      autoCorrect={false}
      clearButtonMode="while-editing"
    />
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={filteredSections}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
        SectionSeparatorComponent={() => <View style={{ height: 12 }} />}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={ListHeader}
        keyboardShouldPersistTaps="handled"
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
  search: {
    backgroundColor: "#FFFFFF",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 12,
    fontSize: 14,
    color: "#111827",
  },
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
