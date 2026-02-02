import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const PayPalButton = ({ product, onSuccess }) => {
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();
  
  // Convert NPR to USD (approximate for demo)
  const usdAmount = (product.price / 130).toFixed(2);

  return (
    <PayPalScriptProvider options={{ 
      "client-id": "test", // Sandbox client ID
      currency: "USD",
      intent: "capture"
    }}>
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [{
              amount: {
                value: usdAmount,
                currency_code: "USD"
              },
              description: product.name
            }]
          });
        }}
        onApprove={async (data, actions) => {
          const details = await actions.order.capture();
          
          // Create order in localStorage
          const order = {
            items: [{ ...product, quantity: 1 }],
            total: product.price,
            paypalOrderId: details.id,
            paymentStatus: 'Completed'
          };
          
          addOrder(order);
          onSuccess(order);
        }}
        onError={(err) => {
          console.error("PayPal Error:", err);
          alert("Payment failed. Please try again.");
        }}
      />
    </PayPalScriptProvider>
  );
};

export default PayPalButton;