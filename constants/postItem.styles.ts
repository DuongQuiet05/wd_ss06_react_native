import { StyleSheet } from "react-native";

export const postItemStyles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  meta: {
    fontSize: 13,
    color: "#4B5563",
    marginTop: 2,
  },
  link: {
    color: "#2F855A",
    fontWeight: "600",
  },
});
