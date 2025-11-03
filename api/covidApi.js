import axios from "axios";

const BASE_URL = "https://disease.sh/v3/covid-19";

export const getCountries = async () => {
  const response = await axios.get(`${BASE_URL}/countries`);
  return response.data;
};

export const getCountryData = async (country) => {
  const response = await axios.get(`${BASE_URL}/historical/${country}?lastdays=30`);
  return response.data;
};
