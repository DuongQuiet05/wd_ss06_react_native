import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { footerStyles as s } from "../constants/footer.styles";

export function BlogListFooter({
  loading,
  hasMore,
}: {
  loading: boolean;
  hasMore: boolean;
}) {
  if (!loading && !hasMore) {
    return (
      <View style={s.wrap}>
        <Text style={s.text}>Hết dữ liệu rồi</Text>
      </View>
    );
  }

  return (
    <View style={s.wrap}>
      {loading ? (
        <>
          <ActivityIndicator />
          <Text style={s.text}>Đang tải thêm...</Text>
        </>
      ) : (
        <Text style={s.text}>Kéo xuống để tải thêm</Text>
      )}
    </View>
  );
}
