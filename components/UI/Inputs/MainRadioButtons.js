import React, { useEffect } from 'react';

import styled, { css } from 'styled-components';

const TextLabelStyle = styled.label.attrs(({ htmlFor }) => {
  return {
    htmlFor,
  };
})`
  display: block;
  position: relative;
  left: 3rem;
  margin-bottom: 1rem;
  cursor: pointer;
  font-size: 1.5rem;
  user-select: none;
  width: fit-content;
  color: ${({ theme }) => theme.colors.primary};

  input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
  }

  .checkmark {
    position: absolute;
    top: 0;
    left: 3.5rem;
    height: 1.8rem;
    width: 1.8rem;
    border-radius: 50%;
    ${({ isSelected, htmlFor }) =>
      isSelected === htmlFor
        ? css`
            background-color: ${({ theme }) => theme.colors.primary};
          `
        : css`
            background-color: ${({ theme }) => theme.colors.secondaryShade};
          `}
  }

  &:hover input ~ .checkmark {
    ${({ isSelected, htmlFor }) =>
      isSelected === htmlFor
        ? css`
            background-color: ${({ theme }) => theme.colors.primary};
          `
        : css`
            background-color: ${({ theme }) => theme.colors.secondaryHover};
          `}
  }

  .checkmark:after {
    content: '';
    position: absolute;
    ${({ isSelected, htmlFor }) => (isSelected === htmlFor ? 'block' : 'none')};
  }
`;

const MainRadioInput = ({
  mainStyle,
  labelStyle,
  inputStyle,
  id,
  name,
  value,
  onSelect,
  isSelected,
  children,
}) => {
  return (
    <div css={mainStyle || ''}>
      <TextLabelStyle
        css={labelStyle || ''}
        htmlFor={id}
        isSelected={isSelected}
      >
        {children}
        <input
          id={id}
          type='radio'
          name={name}
          value={value}
          css={inputStyle || ''}
          onClick={() => {
            onSelect(id);
          }}
        />
        <span className='checkmark'></span>
      </TextLabelStyle>
    </div>
  );
};

export default MainRadioInput;
