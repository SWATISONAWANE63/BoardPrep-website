import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import InfoPage from './pages/InfoPage.jsx'
import { infoPages } from './data/infoPages.js'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        {Object.entries(infoPages).map(([path, page]) => (
          <Route key={path} path={path} element={<InfoPage key={path} {...page} />} />
        ))}
        <Route path="*" element={<InfoPage {...infoPages.notFound} />} />
      </Route>
    </Routes>
  )
}
