import { useRef } from 'react';
import { css } from 'styled-components';

import FormCard from '../../UI/Cards/FormCard';
import MainTextInput from '../../UI/Inputs/MainTextInput';

const inputStyle = css`
  @media (max-width: 600px) {
    width: 10rem;
  }
`;

const Address = ({ onNext }) => {
  const streetAddressRef = useRef();
  const apptRef = useRef();
  const zipCodeRef = useRef();

  const submitFormHandler = e => {
    e.preventDefault();

    console.log(streetAddressRef.current.value);
    console.log(apptRef.current.value);
    console.log(zipCodeRef.current.value);

    onNext();
  };

  return (
    <FormCard
      className='form-section'
      title='Section 3: Address'
      buttonProps={{ buttonContent: 'Next', buttonClassName: 'submit' }}
      onFormSubmit={submitFormHandler}
    >
      <div className='row'>
        <MainTextInput
          id='street-address'
          type='text'
          placeholder='street address'
          min='8'
          max='30'
          inputStyle={inputStyle}
          ref={streetAddressRef}
          required
        >
          Street address
        </MainTextInput>
        <MainTextInput
          id='appartment'
          type='text'
          placeholder='appartment #'
          min='1'
          max='30'
          inputStyle={inputStyle}
          ref={apptRef}
        >
          Appartment Number (If applicable)
        </MainTextInput>
      </div>
      <div className='row'>
        <MainTextInput
          id='zip-code'
          type='text'
          placeholder='zip code'
          pattern='[0-9]{5}'
          inputStyle={inputStyle}
          ref={zipCodeRef}
          required
        >
          Zip code
        </MainTextInput>
        <div
          css={`
            width: 20rem;
          `}
        ></div>
      </div>
    </FormCard>
  );
};

export default Address;
