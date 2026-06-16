import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import RestaurantPage from "./pages/RestaurantPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import UserProfilePage from "./pages/UserProfilePage";
import RestaurantManagementPage from "./pages/RestaurantManagementPage";
import AddRestaurantPage from "./pages/AddRestaurantPage";
import EditRestaurantPage from "./pages/EditRestaurantPage";
import AddProductPage from "./pages/AddProductPage";
import EditProductPage from "./pages/EditProductPage";
import NotFoundPage from "./pages/NotFoundPage";
import CheckoutPage from "./pages/CheckoutPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/restaurants/:id" element={<RestaurantPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/profile" element={<UserProfilePage />} />
                <Route path="/manage-restaurants" element={<RestaurantManagementPage />} />
                <Route path="/add-restaurant" element={<AddRestaurantPage />} />
                <Route path="/edit-restaurant/:id" element={<EditRestaurantPage />} />
                <Route path="/restaurants/:id/add-product" element={<AddProductPage />} />
                <Route path="/restaurants/:restaurantId/edit-product/:productId" element={<EditProductPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="*" element={<NotFoundPage />} />
                
            </Routes>
        </BrowserRouter>
    );
}

export default App;
