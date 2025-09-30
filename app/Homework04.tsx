import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Person = { id: string; name: string };

const INITIAL: Person[] = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Samuel Johnson" },
  { id: "4", name: "Emily Davis" },
  { id: "5", name: "Michael Brown" },
];

const MORE_BANK = [
  "William Clark",
  "Olivia Wilson",
  "Daniel Martinez",
  "Sophia Anderson",
  "James Taylor",
  "Mia Thomas",
  "Benjamin Harris",
  "Amelia Moore",
  "Lucas Jackson",
  "Harper Martin",
];

function fakeFetch(
  page: number,
  size = 5
): Promise<{ items: Person[]; hasMore: boolean }> {
  return new Promise((res) => {
    setTimeout(() => {
      if (page === 1) {
        res({ items: INITIAL, hasMore: true });
      } else {
        const start = (page - 2) * size; // vì trang 1 đã chiếm INITIAL
        const slice = MORE_BANK.slice(start, start + size).map((name, i) => ({
          id: `${page}-${i}-${start + i}`,
          name,
        }));
        const hasMore = start + size < MORE_BANK.length;
        res({ items: slice, hasMore });
      }
    }, 800);
  });
}

// ======= Component chính =======
export default function Homework04() {
  const [data, setData] = useState<Person[]>([]);
  const [page, setPage] = useState<number>(1);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const firstLoaded = useRef(false);

  const loadPage = useCallback(async (p: number, replace = false) => {
    if (p === 1) setRefreshing(true);
    else setLoadingMore(true);

    const res = await fakeFetch(p);
    setHasMore(res.hasMore);
    setData((prev) => (replace ? res.items : [...prev, ...res.items]));

    if (p === 1) setRefreshing(false);
    else setLoadingMore(false);
  }, []);

  useEffect(() => {
    if (!firstLoaded.current) {
      firstLoaded.current = true;
      loadPage(1, true);
    }
  }, [loadPage]);

  const onRefresh = useCallback(async () => {
    setPage(1);
    await loadPage(1, true);
  }, [loadPage]);

  const loadMore = useCallback(async () => {
    if (loadingMore || refreshing || !hasMore) return;
    const next = page + 1;
    setPage(next);
    await loadPage(next);
  }, [loadingMore, refreshing, hasMore, page, loadPage]);

  const renderItem = ({ item }: { item: Person }) => (
    <View style={styles.card}>
      <Text style={styles.cardText}>{item.name}</Text>
    </View>
  );

  const Footer = () => (
    <View style={styles.footer}>
      {loadingMore ? (
        <>
          <ActivityIndicator />
          <Text style={styles.footerText}>Đang tải thêm...</Text>
        </>
      ) : (
        <TouchableOpacity
          style={[styles.loadBtn, !hasMore && { opacity: 0.5 }]}
          onPress={loadMore}
          activeOpacity={0.8}
          disabled={!hasMore}
        >
          <Text style={styles.loadBtnText}>TẢI THÊM</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={onRefresh}
        onEndReachedThreshold={0.2}
        onEndReached={loadMore}
        ListFooterComponent={Footer}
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
  footer: {
    alignItems: "center",
    marginTop: 4,
    paddingVertical: 12,
  },
  footerText: {
    marginTop: 8,
    color: "#6B7280",
    fontSize: 13,
    fontWeight: "500",
  },
  loadBtn: {
    backgroundColor: "#2196F3",
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 4,
    elevation: 2,
  },
  loadBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.5,
  },
});
