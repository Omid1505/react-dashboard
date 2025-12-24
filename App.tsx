import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Dashboard from "./pages/Dashboard"
import Accounts from "./pages/Accounts"
import Payments from "./pages/Payments"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="accounts" element={<Accounts />} />
        <Route path="payments" element={<Payments />} />
      </Route>
    </Routes>
  )
}
export default App