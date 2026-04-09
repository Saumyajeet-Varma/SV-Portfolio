import { Routes, Route, Link } from "react-router-dom"
import Hero from "./pages/Hero"
import Layout from "./components/Layout"

const App = () => {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hero />} />
        </Route>
      </Routes>
    </>
  )
}

export default App