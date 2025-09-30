import { StyleSheet, Text, View } from "react-native";

interface EmployeeType {
  name: string;
}

const Employee = ({ name }: EmployeeType) => (
  <View style={styles.employee}>
    <Text>{name}</Text>
  </View>
);

const styles = StyleSheet.create({
  employee: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 10,
    // iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    // shadowRadius: 8,
  },
});

export { Employee, EmployeeType };
