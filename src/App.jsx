

function App() {
return (
<>
<Header />
<main style={{ padding: '20px' }}>
<h2>Nossos Produtos em Destaque</h2>
<div style={{ display: 'flex', gap: '20px' }}>
<ProdutoCard /> {/* Produto 1 */}
<ProdutoCard /> {/* Produto 2 (idêntico!) */}
</div>
</main>
</>
);
}
export default App;