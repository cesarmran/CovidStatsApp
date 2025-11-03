import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function CountryItem({ country, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: country.countryInfo.flag }} style={styles.flag} />
      <View style={styles.info}>
        <Text style={styles.name}>{country.country}</Text>
        <Text style={styles.cases}>Cases: {country.cases.toLocaleString()}</Text>
        <Text style={styles.deaths}>Deaths: {country.deaths.toLocaleString()}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f7f7f7",
    borderRadius: 10,
    padding: 10,
    marginVertical: 6,
    elevation: 2,
  },
  flag: {
    width: 50,
    height: 30,
    borderRadius: 5,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cases: {
    fontSize: 14,
    color: "#007AFF",
  },
  deaths: {
    fontSize: 13,
    color: "red",
  },
});
