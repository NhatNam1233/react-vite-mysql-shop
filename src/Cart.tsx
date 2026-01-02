import { useEffect, useState } from "react";
import axios from "axios";

export default function Cart() {
  const [items, setItems] = useState<any[]>([]);

  const loadCart = async () => {
    const res = await axios.get("http://localhost:3001/cart");
    setItems(res.data);
  };

  const checkout = async () => {
    await axios.delete("http://localhost:3001/cart");
    setItems([]);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div style={{ padding: 40 }}>
      <h3>Giỏ hàng của bạn</h3>

      {items.map(i => (
        <div key={i.id}>
          {i.name} — {i.price.toLocaleString()} đ
        </div>
      ))}

      <h4 style={{ color: "red" }}>
        Tổng thanh toán: {total.toLocaleString()} đ
      </h4>

      <button
        style={{ background: "green", color: "#fff", padding: 10 }}
        onClick={checkout}
      >
        Thanh toán ngay
      </button>
    </div>
  );
}
