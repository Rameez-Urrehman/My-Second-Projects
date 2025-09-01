import { useState } from "react";

export default function State() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [items, setItems] = useState([]);

  const handletitle = (e) => setTitle(e.target.value);
  const handleprice = (e) => setPrice(e.target.value);
  const handlestock = (e) => setStock(e.target.value);

  const handleclick = () => {
    const item = { title, price, stock };
    setItems([...items, item]);
    setTitle("");
    setPrice("");
    setStock("");
  };

  return (
    <>
      <div style={{
        background: 'red',
        padding: '2rem',
        marginTop: '8rem',
        margin: '7rem',
        textAlign: 'center'
      }}>

        <div>
           <div><h2>Struggle Struggle</h2></div>
          <input
            style={{ margin: '5px' }}
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={handletitle}
          />
          <input
            style={{ margin: '5px' }}
            type="text"
            placeholder="Enter price"
            value={price}
            onChange={handleprice}
          />
          <input
            style={{ margin: '5px' }}
            type="text"
            placeholder="Enter stock"
            value={stock}
            onChange={handlestock}
          />
        </div>

        <div>
          <button className="btn btn-primary" onClick={handleclick}>
            Save Info
          </button>
        </div>
      </div>


      <div className="container">
        <div className="row">
          {items.map((item, index) => (
            <div key={index} className="card m-4 col-md-2">
              <div className="card-body">
                <h2 className="card-title">Title: {item.title}</h2>
                <h5 className="card-price">Price: {item.price}</h5>
                <p className="card-stock">Stock: {item.stock}</p>
              </div>
            </div>
          ))}
        </div>
      </div>


      
    </>
  );
}