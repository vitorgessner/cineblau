import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router';
import Header from './layouts/Header.tsx';
import NotFound from './shared/components/NotFound.tsx';
import Index from './features/films/pages/Index.tsx';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import Films from './features/films/pages/Films.tsx';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
      <Routes>
        <Route element={<Header />}>
            <Route path='/' element={<Index />} />
            <Route path='/films' element={<Films />} />
            <Route path='/*' element={<NotFound />} />
        </Route>
      </Routes>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
