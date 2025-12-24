import { Outlet } from "react-router-dom"

function Layout() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>LAYOUT IS RENDERING</h1>
      <Outlet />
    </div>
  )
}
export default Layout