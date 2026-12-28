import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import LogListPage from './pages/LogListPage.jsx'
import LogNewPage from './pages/LogNewPage.jsx'
import LogDetailPage from './pages/LogDetailPage.jsx'
import LogEditPage from './pages/LogEditPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// 주소(path)와 보여줄 페이지(element)를 짝지어 둔 표
export default function App() {
  return (
    <Routes>
      {/* Layout이 바깥 틀이 되고, 안쪽 페이지만 주소에 따라 바뀐다. */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/logs" element={<LogListPage />} />
        <Route path="/logs/new" element={<LogNewPage />} />
        <Route path="/logs/:id" element={<LogDetailPage />} />
        <Route path="/logs/:id/edit" element={<LogEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
