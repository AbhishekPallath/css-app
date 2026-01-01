import Sidebars from "./components/Sidebars.jsx"
import Topbar from "./components/Topbar.jsx"
import Artistrow from "./components/Artistrow.jsx"
import Musicgrid from "./components/Musicgrid.jsx"


export default function App() {
  return (
    <div className="app">
      <Sidebars />
      <div className="main">
        <Topbar />
        <Artistrow />
        <Musicgrid />
      </div>
    </div>
  )
}
