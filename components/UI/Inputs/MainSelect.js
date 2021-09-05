import React from 'react';

import styled from 'styled-components';

const TextLabelStyle = styled.label.attrs(({ htmlFor }) => {
  return {
    htmlFor,
  };
})`
  display: block;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 2rem;
`;

const SelectInputStyle = styled.select.attrs(({ id, name }) => {
  return {
    id,
    name,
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

const MainSelect = React.forwardRef(
  (
    {
      mainStyle,
      labelStyle,
      selectStyle,
      id,
      name,
      options,
      placeholder,
      required,
      children,
    },
    ref,
  ) => {
    return (
      <div css={mainStyle || ''}>
        <TextLabelStyle htmlFor={id} css={labelStyle || ''}>
          {children}
        </TextLabelStyle>
        <SelectInputStyle
          id={id}
          name={name}
          css={selectStyle || ''}
          ref={ref}
          required={required || ''}
        >
          {placeholder && (
            <option value='' disabled selected hidden>
              {placeholder}
            </option>
          )}
          {options.map(value => {
            const textValue = value[0].toUpperCase() + value.slice(1);
            return (
              <option key={value} value={value}>
                {textValue}
              </option>
            );
          })}
        </SelectInputStyle>
      </div>
    );
  },
);

MainSelect.displayName='MainSelect' // Needed for build time.

export default MainSelect;
