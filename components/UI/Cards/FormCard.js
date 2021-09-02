import styled from 'styled-components';

import MainButton from '../Buttons/MainButton';

const FormCardSty = styled.div`
  padding: 2rem;
  text-align: center;
  border-radius: 1rem;
  background: ${({ theme }) => theme.colors.secondary};

  h1 {
    font-size: 3rem;
    margin-bottom: 2rem;
    color: ${({ theme }) => theme.colors.primary};
  }

  button {
    font-size: 1.25rem;
    margin-top: 1rem;
    padding: 0.5rem 8rem;
  }
`;

const FormCard = ({ button, title, onFormSubmit, children, className }) => {
  return (
    <FormCardSty className={className}>
      <h1>{title}</h1>
      <form onSubmit={onFormSubmit}>
        {children}
        <MainButton opposite className='submit'>{button}</MainButton>
      </form>
    </FormCardSty>
  );
};

export default FormCard;
