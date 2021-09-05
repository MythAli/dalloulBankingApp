import { useRef, useState } from 'react';
import { css } from 'styled-components';

import FormCard from '../../UI/Cards/FormCard';
import MainTextInput from '../../UI/Inputs/MainTextInput';
import MainSelect from '../../UI/Inputs/MainSelect';
import MainRadioInput from '../../UI/Inputs/MainRadioButtons';

const inputStyle = css`
  @media (max-width: 600px) {
    width: 10rem;
  }
`;
const selectStyle = inputStyle;

const Identification = ({ onNext }) => {
  const [isUSCitizen, setIsUSCitizen] = useState('yes');
  const selectUSCitizenHandler = value => {
    setIsUSCitizen(value);
  };
  const birthDateRef = useRef();
  const sSNRef = useRef();
  const typeOfIdRef = useRef();
  const idNumberRef = useRef();
  const issuingStateRef = useRef();

  const submitFormHandler = e => {
    e.preventDefault();

    console.log(isUSCitizen);
    console.log(birthDateRef.current.value);
    console.log(sSNRef.current.value);
    console.log(typeOfIdRef.current.value);
    console.log(idNumberRef.current.value);
    console.log(issuingStateRef.current.value);

    onNext();
  };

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
    <FormCard
      className='form-section'
      title='Section 2: Identification'
      buttonProps={{ buttonContent: 'Next', buttonClassName: 'submit' }}
      onFormSubmit={submitFormHandler}
    >
      <div
        className='row'
        css={`
          justify-content: center !important;
        `}
      >
        <div>
          <h3
            css={`
              font-size: 1.5rem;
              color: ${({ theme }) => theme.colors.primary};
            `}
          >
            Are You A US Citizen
          </h3>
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
    </FormCard>
  );
};

export default Identification;
