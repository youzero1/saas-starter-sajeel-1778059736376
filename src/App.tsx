import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import NotesPage from '@/pages/NotesPage';
import HabitsPage from '@/pages/HabitsPage';
import Layout from '@/components/layout/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="notes" element={<NotesPage />} />
          <Route path="habits" element={<HabitsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
