import React from 'react';

import styled, { css } from 'styled-components';

const TextLabelStyle = styled.label.attrs(({ htmlFor }) => {
  return {
    htmlFor,
  };
})`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 2rem;
`;

const TextInputStyle = styled.input.attrs(({ id, type, name, placeholder }) => {
  return {
    id,
    type: type || 'text',
    name: name || id,
    placeholder: placeholder || 'please enter value',
  };
})`
  display: block;
  outline: none;
  padding: 0.5rem;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 0.25rem;
  width: 20rem;

  margin: 1rem auto;
  font-size: inherit;
`;

const MainTextInput = React.forwardRef(
  (
    {
      mainStyle,
      labelStyle,
      inputStyle,
      id,
      type,
      placeholder,
      min,
      max,
      pattern,
      required,
      children,
    },
    ref,
  ) => {
    return (
      <div css={mainStyle || ''}>
        <TextLabelStyle css={labelStyle || ''} htmlFor={id}>
          {children}
        </TextLabelStyle>
        <TextInputStyle
          css={inputStyle || ''}
          id={id}
          type={type}
          placeholder={placeholder || ''}
          min={min}
          max={max}
          pattern={pattern || null}
          ref={ref}
          required={required || ''}
        />
      </div>
    );
  },
);

MainTextInput.displayName = 'MainSelect'; // Needed for build time.

export default MainTextInput;
