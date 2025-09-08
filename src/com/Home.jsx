import styled from 'styled-components';

const StyledMain = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
`;

export default function Home(){
  return (
    <StyledMain>
      <h1>Welcome to The Shop!</h1>
      <p>Feel free to check out our products on the Shop Tab or the cart for checkout</p>
    </StyledMain>
  );
}