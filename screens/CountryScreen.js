import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, Dimensions, StyleSheet } from "react-native";
import { getCountryData } from "../api/covidApi";
import { LineChart } from "react-native-chart-kit";

export default function CountryScreen({ route }) {
  const { country } = route.params;
  const [data, setData] = useState(null);

  useEffect(() => {
    loadCountry();
  }, []);

  const loadCountry = async () => {
    const res = await getCountryData(country);
    setData(res);
  };

  if (!data) return <Text style={{ textAlign: "center", marginTop: 20 }}>Loading...</Text>;

  const cases = Object.values(data.timeline.cases);
  const labels = Object.keys(data.timeline.cases).map((date) => date.substring(0, 5));

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{country}</Text>
      <Image
        source={{ uri: `https://flagcdn.com/w320/${data.country?.toLowerCase()}.png` }}
        style={styles.flag}
      />

      <LineChart
        data={{
          labels: labels,
          datasets: [{ data: cases }],
        }}
        width={Dimensions.get("window").width - 20}
        height={220}
        yAxisSuffix=""
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        style={styles.chart}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center" },
  flag: { width: 120, height: 80, alignSelf: "center", marginVertical: 10 },
  chart: { borderRadius: 8, marginVertical: 20 },
});
