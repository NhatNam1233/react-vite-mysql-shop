import { useEffect, useState } from "react";
import axios from "axios";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const Checkout: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    axios.get<CartItem[]>("http://localhost:3001/cart")
      .then(res => setCart(res.data));
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Giỏ hàng</h2>

      {cart.length === 0 && <p>Chưa có sản phẩm</p>}

      {cart.map(item => (
        <p key={item.id}>
          {item.name} - {item.price.toLocaleString()} đ
        </p>
      ))}
    </div>
  );
};

export default Checkout;
