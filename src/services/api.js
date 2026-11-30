import axios from "axios"

// One axios instance for the whole app.
// Today the "API" is JSON files in public/data. To use a real backend later,
// only baseURL (and the paths below) change; components stay the same.
const api = axios.create({
  baseURL: "/data",
  timeout: 10000,
})

export async function getProducts() {
  const response = await api.get("/products.json")
  return response.data
}

export async function getBlogPosts() {
  const response = await api.get("/blogs.json")
  return response.data
}

export default api
