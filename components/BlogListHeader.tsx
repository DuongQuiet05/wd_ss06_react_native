import React from "react";
import { Text, View } from "react-native";
import { headerStyles as s } from "../constants/header.styles";

export function BlogListHeader({ total }: { total: number }) {
  return (
    <View style={s.wrapper}>
      <Text style={s.title}>Danh sách bài viết</Text>
      <Text style={s.subtitle}>Số lượng bài viết: {total}</Text>
    </View>
  );
}
