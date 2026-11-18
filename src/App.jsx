import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home/index.jsx';
import Library from './pages/Library/index.jsx';
import BookDetail from './pages/BookDetail/index.jsx';
import Reader from './pages/Reader/index.jsx';
import Profile from './pages/Profile/index.jsx';
import Collections from './pages/Collections/index.jsx';
import Contact from './pages/Contact/index.jsx';
import NotFound from './pages/NotFound/index.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/biblioteca" element={<Library />} />
        <Route path="/libro/:slug" element={<BookDetail />} />
        <Route path="/leer/:slug/:cap" element={<Reader />} />
        <Route path="/bitacora" element={<Profile />} />
        <Route path="/colecciones" element={<Collections />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
