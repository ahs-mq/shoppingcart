export default function Cart(props) {
  const { data, itemAdd, itemRemove , price } = props;

  const cartElements = Object.values(data).map(item => (
    <div key={item.product.id} className="product-card">
      <h3>{item.product.title}</h3>
      <p>{item.product.price} USD</p>
      <p>Quantity: {item.quantity}</p>
      <img src={item.product.image} width="100" alt={item.product.title} />
      <button onClick={() => itemAdd(item.product.id, item.product)}>+</button>
      <button onClick={() => itemRemove(item.product.id)}>-</button>
    </div>
  ));

  return (
    <div>
      <h3>Test 3</h3>
      {cartElements}
      <p>price {price}</p>
    </div>
  );
}