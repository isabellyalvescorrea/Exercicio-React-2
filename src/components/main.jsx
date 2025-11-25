import { StrictMode } from 'react';
import App from './src/App.jsx';
import Header from './src/components/Header.jsx';
import ProdutoCard from './ProdutoCard.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Header />
    <ProdutoCard />
  </StrictMode>
)
