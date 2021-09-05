import styled, { css } from 'styled-components';
import SignUpForm from './SignUpForm';
import Image from 'next/image';

const SignUpStyle = styled.div`
  width: 100vw;
  height: 100vh;
  min-width: 100vw;
  img {
    width: 100vw;
    height: 100vh;
    object-fit: cover;
    z-index: -1;
  }
`;

const SignUp = ({ children }) => {
  return (
    <SignUpStyle>
      <img
        src='/images/signInPage.jpg'
        alt='Aerial View of City'
        width='1280'
        height='720'
        // placeholder='blur'
        // blurDataURL='/images/signInPage.jpg'
      />
      <SignUpForm>{children}</SignUpForm>
    </SignUpStyle>
  );
};

export default SignUp;
