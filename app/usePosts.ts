import { fetchPosts } from "@/constants/fakeApi";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Post } from "../components/PostItem";

const PAGE_SIZE = 10;

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const firstLoadRef = useRef(false);

  const load = useCallback(async (nextPage: number, replace = false) => {
    setIsLoadingMore(true);
    const res = await fetchPosts({ page: nextPage, pageSize: PAGE_SIZE });
    setTotalCount(res.total);
    setHasMore(res.hasMore);
    setPosts((prev) => (replace ? res.items : [...prev, ...res.items]));
    setIsLoadingMore(false);
  }, []);

  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    const next = page + 1;
    setPage(next);
    load(next);
  }, [isLoadingMore, hasMore, page, load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setPage(1);
    await load(1, true);
    setRefreshing(false);
  }, [load]);

  useEffect(() => {
    if (!firstLoadRef.current) {
      firstLoadRef.current = true;
      load(1, true);
    }
  }, [load]);

  return {
    posts,
    totalCount,
    isLoadingMore,
    hasMore,
    loadMore,
    refreshing,
    onRefresh,
  };
}
