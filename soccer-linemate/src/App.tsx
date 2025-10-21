import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Roster from './pages/Roster';
import LineupPage from './pages/Lineup';
import MatchPage from './pages/Match';
import './components/ui.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/roster" replace />} />
          <Route path="roster" element={<Roster />} />
          <Route path="lineup" element={<LineupPage />} />
          <Route path="match" element={<MatchPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
