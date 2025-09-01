import axios from "axios";

const BASE = "https://dummyjson.com";

export async function fetchProducts({ skip = 0, limit = 10 }) {
  const url = `${BASE}/products?limit=${limit}&skip=${skip}`;
  const res = await axios.get(url);
  return res.data;
}