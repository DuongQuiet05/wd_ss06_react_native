import React from "react";
import { FlatList, View } from "react-native";
import { BlogListFooter } from "../components/BlogListFooter";
import { BlogListHeader } from "../components/BlogListHeader";
import { PostItem } from "../components/PostItem";
import { usePosts } from "./usePosts";

export default function Homework08() {
  const {
    posts,
    isLoadingMore,
    hasMore,
    loadMore,
    totalCount,
    refreshing,
    onRefresh,
  } = usePosts();

  return (
    <View style={{ flex: 1, backgroundColor: "#ECEEF1", padding: 12 }}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostItem post={item} />}
        ListHeaderComponent={<BlogListHeader total={totalCount} />}
        ListFooterComponent={
          <BlogListFooter loading={isLoadingMore} hasMore={hasMore} />
        }
        onEndReachedThreshold={0.2}
        onEndReached={() => {
          if (!isLoadingMore && hasMore) loadMore();
        }}
        refreshing={refreshing}
        onRefresh={onRefresh}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}
