import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import "./App.css";
import Cart from "./Cart";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20, borderBottom: "1px solid #ddd" }}>
        <b>🛒 Shop Basic</b>
        <div style={{ marginTop: 10 }}>
          <Link to="/">🏠 Trang chủ</Link> |{" "}
          <Link to="/cart">🧾 Giỏ hàng</Link>
        </div>
      </div>

      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}
