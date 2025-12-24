type HeaderProps = {
  title: string
}

function Header({ title }: HeaderProps) {
  return (
    <header
      style={{
        padding: "1rem 2rem",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #ddd",
        fontWeight: 600,
      }}
    >
      {title}
    </header>
  )
}
export default Header