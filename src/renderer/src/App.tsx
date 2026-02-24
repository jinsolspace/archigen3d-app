import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Library from './pages/Library'
import Train from './pages/Train'
import Generate from './pages/Generate'
import Search from './pages/Search'

function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Library />} />
        <Route path="train" element={<Train />} />
        <Route path="generate" element={<Generate />} />
        <Route path="search" element={<Search />} />
      </Route>
    </Routes>
  )
}

export default App
