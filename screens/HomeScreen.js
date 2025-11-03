import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { getCountries } from "../api/covidApi";
import CountryItem from "../components/CountryItem";

export default function HomeScreen({ navigation }) {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getCountries();
    setCountries(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>COVID-19 World Stats</Text>
      <FlatList
        data={countries}
        keyExtractor={(item) => item.country}
        renderItem={({ item }) => (
          <CountryItem
            country={item}
            onPress={() =>
              navigation.navigate("Country", { country: item.country })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
  },
  card: { flexDirection: "row", alignItems: "center", marginVertical: 10 },
  flag: { width: 50, height: 30, marginRight: 10, borderRadius: 5 },
  name: { fontSize: 16, fontWeight: "bold" },
  cases: { fontSize: 14, color: "gray" },
});
