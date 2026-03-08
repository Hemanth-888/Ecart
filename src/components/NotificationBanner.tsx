import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const NotificationBanner: React.FC = () => {
  const { state } = useCart();

  if (!state.notification) return null;

  const { message, type } = state.notification;

  return (
    <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex items-center space-x-2 px-4 py-2 rounded-md shadow-lg ${
      type === 'add' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`}>
      {type === 'add' ? (
        <CheckCircle className="h-5 w-5" />
      ) : (
        <XCircle className="h-5 w-5" />
      )}
      <span className="font-medium">{message}</span>
    </div>
  );
};

export default NotificationBanner;