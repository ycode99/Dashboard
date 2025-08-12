import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import axios from 'axios';
import { toast } from '@/hooks/use-toast';

export interface Customer {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

interface CustomerState {
  customers: Customer[];
  loading: boolean;
  error: string | null;
}

type CustomerAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_CUSTOMERS'; payload: Customer[] }
  | { type: 'ADD_CUSTOMER'; payload: Customer }
  | { type: 'DELETE_CUSTOMER'; payload: number }
  | { type: 'SET_ERROR'; payload: string | null };

const initialState: CustomerState = {
  customers: [],
  loading: false,
  error: null,
};

function customerReducer(state: CustomerState, action: CustomerAction): CustomerState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_CUSTOMERS':
      return { ...state, customers: action.payload, loading: false, error: null };
    case 'ADD_CUSTOMER':
      return { ...state, customers: [...state.customers, action.payload] };
    case 'DELETE_CUSTOMER':
      return { ...state, customers: state.customers.filter(c => c.id !== action.payload) };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

interface CustomerContextType {
  state: CustomerState;
  fetchCustomers: () => Promise<void>;
  addCustomer: (customerData: Omit<Customer, 'id'>) => Promise<void>;
  deleteCustomer: (id: number) => Promise<void>;
  getRecentCustomers: () => Customer[];
  getTotalCustomers: () => number;
}

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

const API_BASE_URL = 'http://localhost:3000';

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(customerReducer, initialState);

  const fetchCustomers = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await axios.get(`${API_BASE_URL}/customers`);
      dispatch({ type: 'SET_CUSTOMERS', payload: response.data });
    } catch (error) {
      const errorMessage = 'Failed to fetch customers. Make sure JSON Server is running.';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const addCustomer = async (customerData: Omit<Customer, 'id'>) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await axios.post(`${API_BASE_URL}/customers`, customerData);
      dispatch({ type: 'ADD_CUSTOMER', payload: response.data });
      toast({
        title: "Success",
        description: "Customer added successfully!",
      });
    } catch (error) {
      const errorMessage = 'Failed to add customer';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const deleteCustomer = async (id: number) => {
    try {
      await axios.delete(`${API_BASE_URL}/customers/${id}`);
      dispatch({ type: 'DELETE_CUSTOMER', payload: id });
      toast({
        title: "Success",
        description: "Customer deleted successfully!",
      });
    } catch (error) {
      const errorMessage = 'Failed to delete customer';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const getRecentCustomers = () => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    return state.customers.filter(customer => {
      const customerDate = new Date(customer.createdAt);
      return customerDate >= sevenDaysAgo;
    });
  };

  const getTotalCustomers = () => state.customers.length;

  useEffect(() => {
    fetchCustomers();
  }, []);

  const value = {
    state,
    fetchCustomers,
    addCustomer,
    deleteCustomer,
    getRecentCustomers,
    getTotalCustomers,
  };

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomers() {
  const context = useContext(CustomerContext);
  if (context === undefined) {
    throw new Error('useCustomers must be used within a CustomerProvider');
  }
  return context;
}