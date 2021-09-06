import { Fragment, useState } from 'react';
import styled, { css } from 'styled-components';
import Image from 'next/image';
import Link from 'next/link';

import useWindowSize from '../../../customHooks/useWindowSize';
import MainButton from '../../UI/Buttons/MainButton';

const NavStyle = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 1rem;
  font-weight: bold;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primary};
  box-shadow: 0 1px 3px 1px ${({ theme }) => theme.colors.primary};
  z-index: 100;
  font-size: 1rem;
  transition: all ease 0.3s;

  .image {
    width: 15rem;
    height: 5rem;
    min-width: 15rem;
    border-radius: 0.4rem;
    border-top-left-radius: 3rem;
    overflow: hidden;
    cursor: pointer;
    margin: 0 auto;
    margin-right: 1.25rem;

    img {
      width: 15rem;
      height: 5rem;
      object-fit: cover;
    }
  }

  section {
    display: flex;
    align-items: center;
    margin: 0 auto;
  }

  a {
    margin-right: 2rem;
    font-size: 1.25rem;
  }

  @media (max-width: 1200px) {
    a {
      margin-right: 1.25rem;
    }
  }

  @media (max-width: 1100px) {
    flex-direction: column;
    height: 100vh;
    ${({ dropDown }) =>
      dropDown
        ? css`
            transform: translateY(0);
          `
        : css`
            transform: translateY(-51.5rem);
          `}

    .image {
      margin: 0;
      margin-bottom: 1rem;
    }

    section {
      flex-direction: column;
      margin: 0 0 0 1rem;

      a {
        margin: 0;
        margin-bottom: 1rem;
      }
    }
  }
`;

const DropDownButton = styled.button`
  display: inline-block;
  background-color: ${({ theme }) => theme.colors.secondary};
  border-color: ${({ theme }) => theme.colors.secondary};
  border-style: none;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.2);
  border-radius: 0.4rem;
  z-index: 100;
  cursor: pointer;
  margin-top: auto;

  .bar1,
  .bar2,
  .bar3 {
    width: 2.188rem;
    height: 0.313rem;
    background-color: ${({ theme }) => theme.colors.primary};
    margin: 0.375rem 0;
    transition: all ease 0.3s;
  }

  .bar1 {
    ${({ dropDown }) =>
      dropDown
        ? css`
            transform: rotate(-45deg) translate(-0.5rem, 0.5rem);
          `
        : ''}
  }

  .bar2 {
    opacity: ${({ dropDown }) => (dropDown ? 0 : 1)};
  }

  .bar3 {
    ${({ dropDown }) =>
      dropDown
        ? css`
            transform: rotate(45deg) translate(-0.5rem, -0.5rem);
          `
        : ''}
  }
`;
const Nav = () => {
  const [dropDown, setDropDown] = useState(false);

  const size = useWindowSize();

  const dropDownHandler = () => {
    setDropDown(currentState => !currentState);
  };

  const NavButton = ({ path, children }) => (
    <Link href={`/${path}`} passHref>
      <MainButton as='a' onClick={dropDownHandler}>
        {children}
      </MainButton>
    </Link>
  );

  return (
    <Fragment>
      <NavStyle dropDown={dropDown}>
        <Link href='/' passHref>
          <section className='image' onClick={dropDownHandler}>
            <img
              src='/images/dalloulLogo.png'
              alt='Dalloul Banking Logo'
              width='500'
              height='500'
              // quality='100'
            />
          </section>
        </Link>
        <section>
          <NavButton path='checkings-savings'>{`Checking & Savings`}</NavButton>
          <NavButton path='credit-cards'>Credit Cards</NavButton>
          <NavButton path='loans'>Loans</NavButton>
          <NavButton path='sign-in'>Sign In</NavButton>
        </section>
        <section>
          <NavButton path='language'>Language</NavButton> {/* To be edited */}
          <NavButton path='help'>Help</NavButton>
        </section>
        {size.width < 1100 && (
          <DropDownButton onClick={dropDownHandler} dropDown={dropDown}>
            <div className='bar1'></div>
            <div className='bar2'></div>
            <div className='bar3'></div>
          </DropDownButton>
        )}
      </NavStyle>
    </Fragment>
  );
};

export default Nav;
