import Image from 'next/image';
import styled, { css } from 'styled-components';
import SignInForm from '../../components/SignIn/SignInForm';

const SignInPageStyle = styled.div`
  width: 100vw;
  height: 100vh;
  min-width: 100vw;
  img {
    width: 100vw;
    height: 100vh;
    object-fit: cover;
  }
`;

const SignInFormStyle = css`
  position: absolute;
  top: 20rem;
  left: 50%;
  transform: translateX(-50%);
  width: 33rem;
  margin: auto;

  @media (max-width: 1100px) {
  }
  @media (max-width: 600px) {
    top: 5rem;
    width: 15rem;
  }
`;

const SignInPage = () => {
  return (
    <SignInPageStyle>
      <img
        src='/images/signInPage.jpg'
        alt='Aerial View of City'
        width='1280'
        height='720'
        // placeholder='blur'
        // blurDataURL='/images/signInPage.jpg'
      />
      <SignInForm className={`${SignInFormStyle}`} />
    </SignInPageStyle>
  );
};

export const getStaticProps = async () => {
  return {
    props: {},
  };
};

export default SignInPage;
