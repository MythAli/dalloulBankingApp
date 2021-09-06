import { useRef, useState } from 'react';
import { useRouter } from 'next/router';
import styled, { css } from 'styled-components';
import Link from 'next/link';

import FormCard from '../UI/Cards/FormCard';
import MainTextInput from '../UI/Inputs/MainTextInput';
import MainCheckBox from '../UI/Inputs/MainCheckBox';

const SignInFormStyle = styled(FormCard)`
  .alternative-options {
    display: flex;

    .forgot-password {
      margin-left: 7rem;
      font-size: 1.25rem;
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  @media (max-width: 1100px) {
  }

  @media (max-width: 600px) {
    .alternative-options {
      flex-direction: column;

      .forgot-password {
        margin-left: 1rem;
        margin-top: 1rem;
      }
    }
    .submit {
      padding: 0.5rem 4rem;
    }
  }
`;

const inputStyle = css`
  @media (max-width: 600px) {
    width: 10rem;
  }
`;

const checkBoxStyle = css`
  @media (max-width: 600px) {
    left: 2rem;
  }
`;

const SignInForm = ({ className }) => {
  const router = useRouter();

  const emailRef = useRef();
  const passwordRef = useRef();

  const [isChecked, setIsChecked] = useState(false);

  const checkBoxHandler = () => {
    setIsChecked(currentState => !currentState);
  };

  const submitFormHandler = e => {
    e.preventDefault();

    console.log(emailRef.current.value);
    console.log(passwordRef.current.value);
    console.log(isChecked);
  };

  return (
    <SignInFormStyle
      css={className}
      title='Weclome'
      buttonProps={{ buttonContent: 'Sign In', buttonClassName: 'submit' }}
      onFormSubmit={submitFormHandler}
    >
      <MainTextInput
        id='email'
        type='email'
        placeholder='Please enter a valid email address'
        inputStyle={inputStyle}
        ref={emailRef}
        required
      >
        Email
      </MainTextInput>
      <MainTextInput
        id='password'
        type='password'
        placeholder='Password'
        min='6'
        max='30'
        inputStyle={inputStyle}
        ref={passwordRef}
        required
      >
        Password
      </MainTextInput>
      <div className='alternative-options'>
        <MainCheckBox
          id='remember-me'
          isChecked={isChecked}
          onCheckBoxClick={checkBoxHandler}
          labelStyle={checkBoxStyle}
        >
          Remember Me
        </MainCheckBox>
        <Link href={`${router.pathname}/forgot-password`}>
          <a className='forgot-password'>Forgot password?</a>
        </Link>
      </div>
    </SignInFormStyle>
  );
};

export default SignInForm;
