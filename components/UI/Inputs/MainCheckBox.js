import styled, { css } from 'styled-components';

const CheckBoxLabelStyle = styled.label.attrs(({ htmlFor }) => {
  return {
    htmlFor,
  };
})`
  display: block;
  text-align: start;
  position: relative;
  left: 5rem;
  padding-left: 1rem;
  cursor: pointer;
  font-size: 1.25rem;
  user-select: none;
  color: ${({ theme }) => theme.colors.primary};

  input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
  }

  &:hover input ~ .checkmark {
    ${({ isChecked }) =>
      isChecked
        ? css`
            background-color: ${({ theme }) => theme.colors.primary};
          `
        : css`
            background-color: ${({ theme }) => theme.colors.secondaryHover};
          `}
  }

  .checkmark {
    position: absolute;
    top: -0.5rem;
    left: -1.5rem;
    height: 2rem;
    width: 2rem;
    ${({ isChecked }) =>
      isChecked
        ? css`
            background-color: ${({ theme }) => theme.colors.primary};
          `
        : css`
            background-color: ${({ theme }) => theme.colors.secondaryShade};
          `}
  }

  .checkmark:after {
    content: '';
    position: absolute;
    display: ${({ isChecked }) => (isChecked ? 'block' : 'none')};
    left: 0.7rem;
    top: 0.2rem;
    width: 0.6rem;
    height: 1.2rem;
    border: solid ${({ theme }) => theme.colors.secondary};
    border-width: 0 0.3rem 0.3rem 0;
    transform: rotate(45deg);
  }
`;

const MainCheckBoxInput = ({
  mainStyle,
  labelStyle,
  inputStyle,
  id,
  name,
  value,
  isChecked,
  onCheckBoxClick,
  children,
}) => {
  return (
    <div css={mainStyle || ''}>
      <CheckBoxLabelStyle
        css={labelStyle || ''}
        htmlFor={id}
        isChecked={isChecked}
      >
        {children}
        <input
          css={inputStyle || ''}
          type='checkbox'
          id={id}
          name={name || id}
          value={value || id}
          onChange={onCheckBoxClick}
        />
        <span className='checkmark'></span>
      </CheckBoxLabelStyle>
    </div>
  );
};

export default MainCheckBoxInput;
