import styled from 'styled-components';

const SignUpFormStyle = styled.div`
  position: absolute;
  top: 10rem;
  left: 50%;
  transform: translateX(-50%);
  width: 75%;
  margin: auto;

  .form-section {
    text-align: center;
    background: transparent;
    padding: 4rem;
    background: ${({ theme }) => theme.colors.primaryShade};
    backdrop-filter: blur(2rem);
    border-radius: 0.5rem;

    h2 {
      width: fit-content;
      margin-right: auto;
      text-align: start;
      border-bottom: 3px double ${({ theme }) => theme.colors.primary};
    }

    .row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 3rem;
    }

    .submit {
      position: absolute;
      bottom: -10rem;
      left: 50%;
      transform: translateX(-50%);
      height: 5rem;
      border-radius: 5rem;
    }

    .submit:before {
      position: absolute;
      left: -3rem;
      bottom: -2rem;
      content: '';
      width: 25rem;
      height: 10rem;
      border-radius: 5rem;
      background-color: ${({ theme }) => theme.colors.primaryShade};
      backdrop-filter: blur(2rem);
      z-index: -1;
    }
  }

  @media (max-width: 1100px) {
    width: 100%;
    .form-section {
      .row {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: none;
        margin-bottom: 3rem;
      }
    }
  }

  @media (max-width: 600px) {
    .form-section {
      .submit {
        padding: 1rem 3rem;
      }
      .submit:before {
        width: 12.5rem;
        height: 7.5rem;
        left: -2rem;
        bottom: -1rem;
      }
    }
  }
`;

const SignUpForm = ({ children }) => {
  return <SignUpFormStyle>{children}</SignUpFormStyle>;
};

export default SignUpForm;
