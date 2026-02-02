import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';

// Public Pages
import Home from './pages/public/Home';
import StoreLocator from './pages/public/StoreLocator';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Product Pages
import ProductList from './pages/products/ProductList';
import ProductDetail from './pages/products/ProductDetail';

// User Pages
import Dashboard from './pages/user/Dashboard';
import ProductReview from './pages/user/ProductReview';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="products" element={<ProductList />} />
            <Route path="products/:id" element={<ProductDetail />} />
            <Route path="stores" element={<StoreLocator />} />
            
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="review/:productId" element={<ProductReview />} />
            
            <Route path="admin" element={<AdminDashboard />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}
export default App;