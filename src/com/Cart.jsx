import styled from 'styled-components';

export default function Cart(props) {
  const { data, itemAdd, itemRemove , price } = props;

  const CartContainer = styled.div`
    display:flex;
    flex-direction: column;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  `;

  const ProductCard = styled.div`
  border: 1px solid #ccc;
  padding: 1rem;
  margin: 1rem;
  border-radius: 8px;
  text-align: center;
  
  // Set fixed dimensions
  width: 250px;
  height: 550px; 
  
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`;

// 3. Define a styled component for the buttons
const CartButton = styled.button`
  background-color: #3498db;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  margin: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  
  &:hover {
    background-color: #2980b9;
  }
`;

  const cartElements = Object.values(data).map(item => (
    <ProductCard key={item.product.id}>
      <h3>{item.product.title}</h3>
      <p>{item.product.price} USD</p>
      <p>Quantity: {item.quantity}</p>
      <img src={item.product.image} width="100" alt={item.product.title} />
      <CartButton  onClick={() => itemAdd(item.product.id, item.product)}>+</ CartButton>
      <CartButton  onClick={() => itemRemove(item.product.id, item.product)}>-</ CartButton>
    </ ProductCard>
  ));

  return (
    <CartContainer>
      <h3>Cart</h3>
      {cartElements}
      <p>price {price} USD</p>
    </CartContainer>
  );
}