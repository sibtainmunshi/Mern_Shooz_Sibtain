import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { Provider } from "react-redux"
import "react-toastify/dist/ReactToastify.css"
import "./index.css"
import App from "./App.jsx"
import { store } from "./store"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Provider makes the Redux store available to every component below it */}
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
