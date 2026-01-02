import axios from "axios";
	
const products = [
	{ id: 1, name: "Áo thun", price: 150000, img: "https://bizweb.dktcdn.net/100/415/697/products/mc1-0224920e-c953-4129-a4b3-d79b600e15fa.jpg?v=1766742797187" },
	{ id: 2, name: "Quần jean", price: 350000, img: "https://product.hstatic.net/1000340796/product/z5758993730474_0d4401e0072d39371079d21fc82bd8d3_d7d9c5bfc7104e2095346048ec104b45.jpg" },
	{ id: 3, name: "Giày sneaker", price: 800000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2IUrT1Xopflu1korbmQhOMLbNdfPJ9XborQ&s" }
];
	
export default function Home() {
	const addToCart = async (p: any) => {
	await axios.post("http://localhost:3001/cart", {
    name: p.name,
	price: p.price
	});
	alert("Đã thêm vào giỏ");
};

  return (
	    <div style={{ padding: 40 }}>
	      <h2>Cửa Hàng Công Nghệ</h2>
      <div style={{ display: "flex", gap: 30 }}>
        {products.map(p => (
          <div key={p.id} style={{ width: 200, textAlign: "center" }}>
	            <img src={p.img} width="150" />
           <h4>{p.name}</h4>
            <p style={{ color: "red" }}>
              {p.price.toLocaleString()} đ
            </p>
	            <button onClick={() => addToCart(p)}>
              Thêm vào giỏ
           </button>
	          </div>
       ))}
      </div>
   </div>
	  );
	}
