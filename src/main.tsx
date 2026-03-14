import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter, Routes, Route } from 'react-router';
import Login from './features/login/components/Login.tsx';
import Header from './layouts/Header.tsx';
import Nav from './layouts/Nav.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Header />}>
          {/* <Route element={<Nav />}> */}
            <Route path='/' element={<App />} />
            <Route path='/login' element={<Login />} />
          {/* </Route> */}
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
