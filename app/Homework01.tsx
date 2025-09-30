import { Employee } from "@/components/Employee";
import { homeworkTitle } from "@/constants/homeworkTitleStyle";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Homework01() {
  const [employees, setEmployees] = useState<string[]>([]);
  useEffect(() => {
    setEmployees([
      "Duong",
      "Linh",
      "Dieu",
      "Ha",
      "Quy",
      "Duyen",
      "Hoang",
      "Huong",
    ]);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={homeworkTitle}>Homework01</Text>
      <FlatList
        style={styles.employeeList}
        data={employees}
        renderItem={({ item }) => <Employee name={item}></Employee>}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        keyExtractor={(key) => key}
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F8F8F8",
    padding: 20,
    gap: 30,
  },
  employeeList: {
    padding: 20,
    height: 500,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ccc",
  },
});
