import styled from 'styled-components';

import MainButton from '../Buttons/MainButton';

const FormCardSty = styled.div`
  padding: 2rem;
  text-align: center;
  border-radius: 1rem;
  background: ${({ theme }) => theme.colors.secondary};

  h2 {
    font-size: 3rem;
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: 3rem;
  }

  button {
    font-size: 1.25rem;
    margin-top: 1rem;
    padding: 0.5rem 8rem;
  }
`;

const FormCard = ({
  title,
  onFormSubmit,
  buttonProps,
  children,
  className,
}) => {
  const { buttonContent, buttonClassName } = buttonProps;
  return (
    <FormCardSty className={className}>
      <form onSubmit={onFormSubmit}>
        <h2>{title}</h2>
        {children}
        <MainButton opposite className={buttonClassName}>
          {buttonContent}
        </MainButton>
      </form>
    </FormCardSty>
  );
};

export default FormCard;
