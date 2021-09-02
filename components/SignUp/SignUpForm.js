import { useRef, useState } from 'react';
import { useRouter } from 'next/router';
import styled, { css } from 'styled-components';

import FormCard from '../UI/Cards/FormCard';
import MainTextInput from '../UI/Inputs/MainTextInput';
import MainSelect from '../UI/Inputs/MainSelect';
import MainRadioInput from '../UI/Inputs/MainRadioButtons';

const SignUpFormStyle = styled(FormCard)`
  text-align: center;
  background: transparent;
  h1 {
    border-bottom: 3px double ${({ theme }) => theme.colors.primary};
  }
  h2 {
    font-size: 3rem;
    color: ${({ theme }) => theme.colors.primary};
    width: fit-content;
    margin-right: auto;
    text-align: start;
    border-bottom: 3px double ${({ theme }) => theme.colors.primary};
    margin-bottom: 3rem;
  }
  h3 {
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.primary};
  }

  section {
    padding: 4rem;
    margin-bottom: 5rem;
    background: ${({ theme }) => theme.colors.primaryShade};
    backdrop-filter: blur(2rem);
    border-radius: 0.5rem;
  }

  .row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 3rem;
  }

  .submit {
    height: 5rem;
    border-radius: 5rem;
  }

  .submit:before {
    position: absolute;
    left: 15.5rem;
    bottom: -0.5rem;
    content: '';
    width: 25rem;
    height: 10rem;
    border-radius: 5rem;
    background-color: ${({ theme }) => theme.colors.primaryShade};
    backdrop-filter: blur(2rem);
    z-index: -1;
  }
  @media (max-width: 1100px) {
    h2 {
      width: fit-content;
    }

    .row {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: none;
      margin-bottom: 3rem;
    }
  }

  @media (max-width: 600px) {
    //
  }
`;

const inputStyle = css`
  @media (max-width: 600px) {
    width: 10rem;
  }
`;
const selectStyle = inputStyle;

const SignInForm = ({ className }) => {
  const router = useRouter();

  // Personal Details:
  const firstNameRef = useRef();
  const middleNameRef = useRef();
  const lastNameRef = useRef();
  const suffixRef = useRef();

  // Identification:
  const [isUSCitizen, setIsUSCitizen] = useState('yes');
  const selectUSCitizenHandler = value => {
    setIsUSCitizen(value);
  };
  const birthDateRef = useRef();
  const sSNRef = useRef();
  const typeOfIdRef = useRef();
  const idNumberRef = useRef();
  const issuingStateRef = useRef();

  // Home Address:
  const streetAddressRef = useRef();
  const apptRef = useRef();
  const zipCodeRef = useRef();

  // Account:
  const usernameRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const emailRef = useRef();
  const phoneNumberRef = useRef();

  const submitFormHandler = e => {
    e.preventDefault();

    console.log(firstNameRef.current.value);
    console.log(middleNameRef.current.value);
    console.log(lastNameRef.current.value);
    console.log(suffixRef.current.value);
    console.log(isUSCitizen);
    console.log(birthDateRef.current.value);
    console.log(sSNRef.current.value);
    console.log(typeOfIdRef.current.value);
    console.log(idNumberRef.current.value);
    console.log(issuingStateRef.current.value);
    console.log(streetAddressRef.current.value);
    console.log(apptRef.current.value);
    console.log(zipCodeRef.current.value);
    console.log(usernameRef.current.value);
    console.log(passwordRef.current.value);
    console.log(confirmPasswordRef.current.value);
    console.log(emailRef.current.value);
    console.log(phoneNumberRef.current.value);
  };

  const suffixOptions = [
    'None',
    'Junior',
    'Senior',
    'II',
    'III',
    'IV',
    'V',
    'VI',
    'VII',
    'VIII',
  ];

  const idOptions = ["Driver's license", 'State ID'];

  const stateOptions = [
    'Alabama',
    'Alaska',
    'American Samoa',
    'Arizona',
    'Arkansas',
    'California',
    'Colorado',
    'Connecticut',
    'Delaware',
    'District of Columbia',
    'Federated States of Micronesia',
    'Florida',
    'Georgia',
    'Guam',
    'Hawaii',
    'Idaho',
    'Illinois',
    'Indiana',
    'Iowa',
    'Kansas',
    'Kentucky',
    'Louisiana',
    'Maine',
    'Marshall Islands',
    'Maryland',
    'Massachusetts',
    'Michigan',
    'Minnesota',
    'Mississippi',
    'Missouri',
    'Montana',
    'Nebraska',
    'Nevada',
    'New Hampshire',
    'New Jersey',
    'New Mexico',
    'New York',
    'North Carolina',
    'North Dakota',
    'Northern Mariana Islands',
    'Ohio',
    'Oklahoma',
    'Oregon',
    'Palau',
    'Pennsylvania',
    'Puerto Rico',
    'Rhode Island',
    'South Carolina',
    'South Dakota',
    'Tennessee',
    'Texas',
    'Utah',
    'Vermont',
    'Virgin Island',
    'Virginia',
    'Washington',
    'West Virginia',
    'Wisconsin',
    'Wyoming',
  ];

  const buttons = [
    { key: 1, id: 'yes', value: 'Yes' },
    { key: 2, id: 'no', value: 'No' },
  ];

  const currentDate = new Date().toISOString().slice(0, 10);

  return (
    <SignUpFormStyle
      css={className}
      title='Tell Us About Yourself'
      button='Submit'
      onFormSubmit={submitFormHandler}
    >
      {/* PERSONAL */}
      <section>
        <h2>Section 1: Personal</h2>
        <div className='row'>
          <MainTextInput
            id='first-name'
            type='text'
            placeholder='first name'
            min='1'
            max='30'
            inputStyle={inputStyle}
            ref={firstNameRef}
            required
          >
            First Name
          </MainTextInput>
          <MainTextInput
            id='middle-name'
            type='text'
            placeholder='middle name'
            min='1'
            max='30'
            inputStyle={inputStyle}
            ref={middleNameRef}
          >
            Middle Name (Optional)
          </MainTextInput>
        </div>

        <div className='row'>
          <MainTextInput
            id='last-name'
            type='text'
            placeholder='last name'
            min='1'
            max='30'
            inputStyle={inputStyle}
            ref={lastNameRef}
            required
          >
            Last Name
          </MainTextInput>

          <MainSelect
            options={suffixOptions}
            selectStyle={selectStyle}
            ref={suffixRef}
          >
            Suffix
          </MainSelect>
        </div>
      </section>

      {/* IDENTIFICATION */}
      <section>
        <h2>Section 2: Identification</h2>
        <div
          className='row'
          css={`
            justify-content: center !important;
          `}
        >
          <div>
            <h3>Are You A US Citizen</h3>
            {buttons.map(({ key, id, value }) => (
              <MainRadioInput
                key={key}
                id={id}
                value={value}
                name='us-citizen'
                isSelected={isUSCitizen}
                onSelect={() => {
                  selectUSCitizenHandler(id);
                }}
              >
                {value}
              </MainRadioInput>
            ))}
          </div>
        </div>
        <div className='row'>
          <MainTextInput
            id='birth-date'
            type='date'
            min={currentDate.replace(
              currentDate.slice(0, 4),
              currentDate.slice(0, 4) - 100,
            )}
            max={currentDate.replace(
              currentDate.slice(0, 4),
              currentDate.slice(0, 4) - 18,
            )}
            inputStyle={inputStyle}
            ref={birthDateRef}
            required
          >
            Birth Date
          </MainTextInput>
          <MainTextInput
            id='social-security-number'
            type='text'
            placeholder='555-55-5555'
            pattern='[0-9]{9}'
            inputStyle={inputStyle}
            ref={sSNRef}
            required
          >
            Social Security Number
          </MainTextInput>
        </div>
        <div className='row'>
          <MainSelect
            options={idOptions}
            placeholder='Select One'
            selectStyle={selectStyle}
            ref={typeOfIdRef}
            required
          >
            Type of ID
          </MainSelect>
          <MainTextInput
            id='id-number'
            type='text'
            placeholder='ID number'
            pattern='[0-9]{8}'
            inputStyle={inputStyle}
            ref={idNumberRef}
            required
          >
            ID number
          </MainTextInput>
        </div>
        <div className='row'>
          <MainSelect
            options={stateOptions}
            placeholder='Select One'
            selectStyle={selectStyle}
            ref={issuingStateRef}
            required
          >
            Issuing state
          </MainSelect>
          <div
            css={`
              width: 20rem;
            `}
          ></div>
        </div>
      </section>

      {/* ADDRESS */}
      <section>
        <h2>Section 3: Address</h2>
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
      </section>

      {/* ACCOUNT */}
      <section>
        <h2>Section 4: Account</h2>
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
          <div
            css={`
              width: 20rem;
            `}
          ></div>
        </div>
      </section>
    </SignUpFormStyle>
  );
};

export default SignInForm;
