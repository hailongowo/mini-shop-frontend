import MainLayout from './layout/MainLayout';
import ProductCard from './components/common/ProductCard';

function App() {
  return (
    <MainLayout>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <ProductCard 
          title="Sản phẩm mẫu 1" 
          price={150000} 
        />
        <ProductCard 
          title="Sản phẩm mẫu 2" 
          price={250000} 
        />
      </div>
    </MainLayout>
  )
}

export default App;