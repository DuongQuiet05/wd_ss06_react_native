// app/index.tsx
import React from "react";
import { View } from "react-native";
import PagerView from "react-native-pager-view";
import { SafeAreaView } from "react-native-safe-area-context";
import Homework01 from "./Homework01";
import Homework02 from "./Homework02";
import Homework03 from "./Homework03";
import Homework04 from "./Homework04";
import Homework05 from "./Homework05";
import Homework06 from "./Homework06";
import Homework08 from "./Homework07_08";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <PagerView style={{ flex: 1 }} initialPage={0}>
        <View key="1">
          <Homework01></Homework01>
        </View>
        <View key="2">
          <Homework02></Homework02>
        </View>
        <View key="3">
          <Homework03></Homework03>
        </View>
        <View key="4">
          <Homework04></Homework04>
        </View>
        <View key="5">
          <Homework05></Homework05>
        </View>
        <View key="6">
          <Homework06></Homework06>
        </View>
        <View key="78">
          <Homework08></Homework08>
        </View>
      </PagerView>
    </SafeAreaView>
  );
}
