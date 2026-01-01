import Logo from "./Logo.jsx"

 function Sidebars() {
  return (
    <aside className="sidebars">
      <Logo />

      <nav>
        <a>🏠 Home</a>
        <a>🔥 Discover</a>
        <a>🎸 Genres</a>
        <a>📈 Trending</a>
        <a>💿 Library</a>
      </nav>
    </aside>
  )
}
export default Sidebars;