/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Expertise from './pages/Expertise';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import SectorDetail from './pages/SectorDetail';
import Certification from './pages/Certification';
import FullExam from './pages/FullExam';

export default function App() {
  const basename = import.meta.env.MODE === 'production' ? '/cio' : '';

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="index.html" element={<Navigate to="/" replace />} />
          <Route path="expertises" element={<Expertise />} />
          <Route path="carrieres" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="secteurs/:slug" element={<SectorDetail />} />
          <Route path="certification" element={<Certification />} />
        </Route>
        <Route path="examen-final-ia" element={<FullExam />} />
      </Routes>
    </BrowserRouter>
  );
}
