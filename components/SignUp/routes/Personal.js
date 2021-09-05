import { useRef } from 'react';
import { css } from 'styled-components';

import FormCard from '../../UI/Cards/FormCard';
import MainTextInput from '../../UI/Inputs/MainTextInput';
import MainSelect from '../../UI/Inputs/MainSelect';

const inputStyle = css`
  @media (max-width: 600px) {
    width: 10rem;
  }
`;
const selectStyle = inputStyle;

const Personal = ({ onNext }) => {
  const firstNameRef = useRef();
  const middleNameRef = useRef();
  const lastNameRef = useRef();
  const suffixRef = useRef();

  const submitFormHandler = e => {
    e.preventDefault();

    console.log(firstNameRef.current.value);
    console.log(middleNameRef.current.value);
    console.log(lastNameRef.current.value);
    console.log(suffixRef.current.value);

    onNext();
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

  return (
    <FormCard
      className='form-section'
      title='Section 1: Personal'
      buttonProps={{ buttonContent: 'Next', buttonClassName: 'submit' }}
      onFormSubmit={submitFormHandler}
    >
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
    </FormCard>
  );
};

export default Personal;
