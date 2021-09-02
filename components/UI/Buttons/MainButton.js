import styled, { css } from 'styled-components';

const MainButton = styled.button`
  display: inline-block;
  cursor: pointer;
  font: inherit;
  border-radius: 0.4rem;
  padding: 0.5rem 1.5rem;
  text-align: center;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.2);
  text-decoration: none;
  ${({ opposite }) =>
    css`
      color: ${({ theme }) =>
        theme.colors[`${opposite ? 'secondary' : 'primary'}`]};
      background: ${({ theme }) =>
        theme.colors[`${opposite ? 'primary' : 'secondary'}`]};
      border: 1px solid
        ${({ theme }) => theme.colors[`${opposite ? 'primary' : 'secondary'}`]};
    `}

  &:hover,
  &:active {
    background-color: ${({ theme }) => theme.colors.primaryHover};
    border-color: ${({ theme }) => theme.colors.primaryHover};
  }
`;

export default MainButton;
