import styled, { css } from 'styled-components';
import SignUpForm from '../../components/SignUp/SignUpForm';

const SignUpPageStyle = styled.div`
  width: 100vw;
  height: fit-content;
  min-width: 100vw;
  background: linear-gradient(
    45deg,
    hsla(0, 0%, 0%, 1),
    hsla(184.2, 100%, 13.9%, 0.6),
    hsla(0, 0%, 0%, 1),
    hsla(184.2, 100%, 13.9%, 0.6),
    hsla(0, 0%, 0%, 1)
  );
  img {
    width: 100vw;
    height: 400vh;
    object-fit: cover;
    z-index: -1;
  }
`;

const SignUpFormStyle = css`
  position: relative;
  top: 5rem;
  width: 75%;
  margin: auto;

  @media (max-width: 1100px) {
    width: 100%;
  }

  @media (max-width: 600px) {
  }
`;

const SignUpPage = () => {
  return (
    <SignUpPageStyle
      css={`
        --primary_green: ${({ theme }) => theme.colors.primary};
        --secondary_white: ${({ theme }) => theme.colors.secondary};
      `}
    >
      <SignUpForm className={`${SignUpFormStyle}`} />
    </SignUpPageStyle>
  );
};

export default SignUpPage;
