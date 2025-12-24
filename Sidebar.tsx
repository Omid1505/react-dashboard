import { Link } from "react-router-dom"

function Sidebar() {
  return (
    <aside
      style={{
        width: "220px",
        backgroundColor: "#f5f5f5",
        padding: "1.5rem",
        height: "100vh",
        boxSizing: "border-box",
      }}
    >
      <h3 style={{ marginBottom: "1rem" }}>Menu</h3>

      <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/accounts">Accounts</Link></li>
        <li><Link to="/payments">Payments</Link></li>
      </ul>
    </aside>
  )
}
export default Sidebar