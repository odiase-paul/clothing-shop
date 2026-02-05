import React, { useContext, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const Verify = () => {
  const { navigate, token, setCartItems, backendUrl } = useContext(ShopContext);
  // const [params, setParams] = useSearchParams();

  const params = new URLSearchParams(window.location.search);
  const success = params.get("success");
  const reference = params.get("reference");
  const orderId = params.get("orderId");
  //NOTE: This is not a secure way to verify stripe payment.
  const verifyPayment = async () => {
    try {
      if (!token) {
        return null;
      }
      if (success) {
        const response = await axios.post(
          backendUrl + "/api/order/verifyStripe",
          { success, orderId },
          { headers: { token } },
        );
        if (response.data.success) {
          setCartItems({});
          navigate("/orders");
        } else {
          navigate("/cart");
        }
      }
      if (reference) {
        const response = await axios.get(
          `${backendUrl}/api/order/verifyPaystack`,
          { params: { reference, orderId } },
        );

        if (response.data.success) {
          setCartItems({});
          navigate("/orders");
        } else {
          toast.error("Payment failed");
          navigate("/cart");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [token]);
  return (
    <div>
      <h2 className="text-center">Verifying payment...</h2>
    </div>
  );
};

export default Verify;
