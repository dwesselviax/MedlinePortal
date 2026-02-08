import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client/react';
import { AppProvider } from './context/AppContext';
import { apolloClient } from './lib/graphql';
import Layout from './components/Layout';
import MyAccount from './pages/MyAccount';
import ProductSearch from './pages/ProductSearch';
import ShoppingCartPage from './pages/ShoppingCart';
import OrderConfirmation from './pages/OrderConfirmation';
import SearchOrders from './pages/SearchOrders';
import TrackShipments from './pages/TrackShipments';
import SearchBackorders from './pages/SearchBackorders';
import SearchReturns from './pages/SearchReturns';
import SearchRejected from './pages/SearchRejected';
import SearchInvoices from './pages/SearchInvoices';
import UploadOrders from './pages/UploadOrders';
import OrderApproval from './pages/OrderApproval';
import AccountProfile from './pages/AccountProfile';
import AccountNotifications from './pages/AccountNotifications';
import ManageDropShips from './pages/ManageDropShips';

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/account" replace />} />
              <Route path="account" element={<MyAccount />} />
              <Route path="account/profile" element={<AccountProfile />} />
              <Route path="account/notifications" element={<AccountNotifications />} />
              <Route path="account/dropships" element={<ManageDropShips />} />
              <Route path="products" element={<ProductSearch />} />
              <Route path="cart" element={<ShoppingCartPage />} />
              <Route path="order-confirmation" element={<OrderConfirmation />} />
              <Route path="orders/search" element={<SearchOrders />} />
              <Route path="orders/track" element={<TrackShipments />} />
              <Route path="orders/backorders" element={<SearchBackorders />} />
              <Route path="orders/returns" element={<SearchReturns />} />
              <Route path="orders/rejected" element={<SearchRejected />} />
              <Route path="invoices" element={<SearchInvoices />} />
              <Route path="upload-orders" element={<UploadOrders />} />
              <Route path="approvals" element={<OrderApproval />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </ApolloProvider>
  );
}
