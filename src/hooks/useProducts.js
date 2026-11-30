import useFetch from "./useFetch"
import { getProducts } from "../services/api"

// Loads all products. Built on the generic useFetch hook.
function useProducts() {
  const { data, loading, error } = useFetch(getProducts)
  return { products: data ?? [], loading, error }
}

export default useProducts
