import { useRef } from 'react';
import { css } from 'styled-components';

import FormCard from '../../UI/Cards/FormCard';
import MainTextInput from '../../UI/Inputs/MainTextInput';

const inputStyle = css`
  @media (max-width: 600px) {
    width: 10rem;
  }
`;

const Account = ({ onNext }) => {
  const usernameRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const emailRef = useRef();
  const phoneNumberRef = useRef();

  const submitFormHandler = e => {
    e.preventDefault();

    console.log(usernameRef.current.value);
    console.log(passwordRef.current.value);
    console.log(confirmPasswordRef.current.value);
    console.log(emailRef.current.value);
    console.log(phoneNumberRef.current.value);
  };

  return (
    <FormCard
      className='form-section'
      title='Section 4: Account'
      buttonProps={{ buttonContent: 'Submit', buttonClassName: 'submit' }}
      onFormSubmit={submitFormHandler}
    >
      <div className='row'>
        <MainTextInput
          id='username'
          type='text'
          placeholder='username'
          min='5'
          max='30'
          inputStyle={inputStyle}
          ref={usernameRef}
          required
        >
          Username
        </MainTextInput>
        <MainTextInput
          id='password'
          type='password'
          placeholder='password'
          min='6'
          max='30'
          inputStyle={inputStyle}
          ref={passwordRef}
        >
          Password
        </MainTextInput>
      </div>
      <div className='row'>
        <MainTextInput
          id='confirm-password'
          type='password'
          placeholder='confirm password'
          min='6'
          max='30'
          inputStyle={inputStyle}
          ref={confirmPasswordRef}
          required
        >
          Confirm Password
        </MainTextInput>
        <MainTextInput
          id='email'
          type='email'
          placeholder='email'
          min='10'
          max='30'
          inputStyle={inputStyle}
          ref={emailRef}
        >
          Email
        </MainTextInput>
      </div>
      <div className='row'>
        <MainTextInput
          id='phone-number'
          type='text'
          placeholder='phone number'
          pattern='[0-9]{10}'
          inputStyle={inputStyle}
          ref={phoneNumberRef}
          required
        >
          Phone number
        </MainTextInput>
      </div>
    </FormCard>
  );
};

export default Account;
