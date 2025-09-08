export default function Shop(props) {
  const { data, itemAdd, itemRemove } = props
  console.log("itemAdd:", itemAdd)
console.log("itemRemove:", itemRemove)

  const shopElements = data.map(product => (
    <div key={product.id} className="product-card">
      <h3>{product.title}</h3>
      <p>{product.price} USD</p>
      <img src={product.image} width="100" />
      <button onClick={() => itemAdd(product.id, product)}>+</button>
      <button onClick={() => itemRemove(product.id)}>-</button>
    </div>
  ))

  return (
    <div>
      <h2>The Shop</h2>
      {shopElements}
    </div>
  )
}