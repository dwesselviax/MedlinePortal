import { createContext, useContext, useReducer, useCallback } from 'react';
import { products, orders, invoices, backorders, returns, accounts, shipments, pendingApprovals } from '../data/mockData';

const AppContext = createContext(null);

const initialState = {
  // Auth & account
  currentAccount: accounts[0],
  accounts: accounts,
  user: { name: 'Sally Test', email: 'sallytest@test.com', role: 'Purchaser' },

  // Cart
  cartItems: [],

  // Data
  products,
  orders,
  invoices,
  backorders,
  returns,
  shipments,
  pendingApprovals,

  // UI state
  sidebarOpen: true,
  notifications: [],

  // JWT
  jwtToken: '',
  graphqlEndpoint: 'https://api.viax.io/graphql',
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cartItems.find(item => item.sku === action.payload.sku);
      if (existing) {
        return {
          ...state,
          cartItems: state.cartItems.map(item =>
            item.sku === action.payload.sku
              ? { ...item, qty: item.qty + (action.payload.qty || 1) }
              : item
          ),
        };
      }
      return {
        ...state,
        cartItems: [...state.cartItems, { ...action.payload, qty: action.payload.qty || 1 }],
      };
    }

    case 'UPDATE_CART_QTY':
      return {
        ...state,
        cartItems: state.cartItems.map(item =>
          item.sku === action.payload.sku ? { ...item, qty: action.payload.qty } : item
        ),
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: state.cartItems.filter(item => item.sku !== action.payload.sku),
      };

    case 'CLEAR_CART':
      return { ...state, cartItems: [] };

    case 'SET_ACCOUNT':
      return { ...state, currentAccount: action.payload };

    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };

    case 'SET_JWT_TOKEN':
      return { ...state, jwtToken: action.payload };

    case 'SET_GRAPHQL_ENDPOINT':
      return { ...state, graphqlEndpoint: action.payload };

    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications] };

    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((_, idx) => idx !== action.payload),
      };

    case 'SUBMIT_ORDER': {
      const newOrder = action.payload;
      return {
        ...state,
        orders: [newOrder, ...state.orders],
        cartItems: [],
      };
    }

    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };

    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };

    case 'SET_ORDERS':
      return { ...state, orders: action.payload };

    case 'SET_INVOICES':
      return { ...state, invoices: action.payload };

    case 'SET_BACKORDERS':
      return { ...state, backorders: action.payload };

    case 'SET_RETURNS':
      return { ...state, returns: action.payload };

    case 'SET_SHIPMENTS':
      return { ...state, shipments: action.payload };

    case 'SET_PENDING_APPROVALS':
      return { ...state, pendingApprovals: action.payload };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Cart actions
  const addToCart = useCallback((product, qty = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { ...product, qty } });
  }, []);

  const updateCartQty = useCallback((sku, qty) => {
    dispatch({ type: 'UPDATE_CART_QTY', payload: { sku, qty } });
  }, []);

  const removeFromCart = useCallback((sku) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { sku } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  // Account actions
  const switchAccount = useCallback((account) => {
    dispatch({ type: 'SET_ACCOUNT', payload: account });
  }, []);

  // UI actions
  const toggleSidebar = useCallback(() => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  }, []);

  const addNotification = useCallback((notification) => {
    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      dispatch({ type: 'REMOVE_NOTIFICATION', payload: state.notifications.length });
    }, 5000);
  }, [state.notifications.length]);

  const removeNotification = useCallback((index) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: index });
  }, []);

  // Auth actions
  const setJwtToken = useCallback((token) => {
    dispatch({ type: 'SET_JWT_TOKEN', payload: token });
  }, []);

  const setGraphqlEndpoint = useCallback((endpoint) => {
    dispatch({ type: 'SET_GRAPHQL_ENDPOINT', payload: endpoint });
  }, []);

  // Order management
  const submitOrder = useCallback((orderData) => {
    dispatch({ type: 'SUBMIT_ORDER', payload: orderData });
  }, []);

  // User actions
  const updateUser = useCallback((userData) => {
    dispatch({ type: 'UPDATE_USER', payload: userData });
  }, []);

  // Data update actions
  const setProducts = useCallback((productsData) => {
    dispatch({ type: 'SET_PRODUCTS', payload: productsData });
  }, []);

  const setOrders = useCallback((ordersData) => {
    dispatch({ type: 'SET_ORDERS', payload: ordersData });
  }, []);

  const setInvoices = useCallback((invoicesData) => {
    dispatch({ type: 'SET_INVOICES', payload: invoicesData });
  }, []);

  const setBackorders = useCallback((backordersData) => {
    dispatch({ type: 'SET_BACKORDERS', payload: backordersData });
  }, []);

  const setReturns = useCallback((returnsData) => {
    dispatch({ type: 'SET_RETURNS', payload: returnsData });
  }, []);

  const setShipments = useCallback((shipmentsData) => {
    dispatch({ type: 'SET_SHIPMENTS', payload: shipmentsData });
  }, []);

  const setPendingApprovals = useCallback((approvalsData) => {
    dispatch({ type: 'SET_PENDING_APPROVALS', payload: approvalsData });
  }, []);

  const value = {
    // State
    ...state,

    // Cart actions
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,

    // Account actions
    switchAccount,

    // UI actions
    toggleSidebar,
    addNotification,
    removeNotification,

    // Auth actions
    setJwtToken,
    setGraphqlEndpoint,

    // Order management
    submitOrder,

    // User actions
    updateUser,

    // Data update actions
    setProducts,
    setOrders,
    setInvoices,
    setBackorders,
    setReturns,
    setShipments,
    setPendingApprovals,

    // Direct dispatch for custom actions
    dispatch,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

// Custom hooks for common operations
export function useCart() {
  const { cartItems, addToCart, updateCartQty, removeFromCart, clearCart } = useApp();
  return { cartItems, addToCart, updateCartQty, removeFromCart, clearCart };
}

export function useAccount() {
  const { currentAccount, accounts, switchAccount } = useApp();
  return { currentAccount, accounts, switchAccount };
}

export function useAuth() {
  const { user, jwtToken, setJwtToken } = useApp();
  return { user, jwtToken, setJwtToken };
}

export function useNotifications() {
  const { notifications, addNotification, removeNotification } = useApp();
  return { notifications, addNotification, removeNotification };
}
