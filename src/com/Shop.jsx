import styled from 'styled-components';

const ShopContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  padding: 2rem;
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

const ShopButton = styled.button`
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

export default function Shop(props) {
  const { data, itemAdd, itemRemove } = props;

  const shopElements = data.map(product => (
    // 4. Use the styled components in the JSX
    <ProductCard key={product.id}>
      <h3>{product.title}</h3>
      <p>{product.price} USD</p>
      <img src={product.image} width="100" />
      <ShopButton onClick={() => itemAdd(product.id, product)}>+</ShopButton>
      <ShopButton onClick={() => itemRemove(product.id)}>-</ShopButton>
    </ProductCard>
  ));

  return (
    <ShopContainer>
      {shopElements}
    </ShopContainer>
  );
}