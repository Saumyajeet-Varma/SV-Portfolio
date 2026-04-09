import { Routes, Route } from "react-router-dom"
import Hero from "./pages/Hero"
import Error from "./pages/Error"
import Layout from "./components/Layout"

const App = () => {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hero />} />
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </>
  )
}

export default App