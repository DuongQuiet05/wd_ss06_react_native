import { postItemStyles as s } from "@/constants/postItem.styles";
import React from "react";
import { Text, View } from "react-native";

export type Post = {
  id: string;
  title: string;
  author: string;
  date: string;
};

export function PostItem({ post }: { post: Post }) {
  return (
    <View style={s.card}>
      <Text style={s.title}>{post.title}</Text>
      <Text style={s.meta}>
        Tác giả: <Text style={s.link}>{post.author}</Text>
      </Text>
      <Text style={s.meta}>Ngày đăng: {post.date}</Text>
    </View>
  );
}
