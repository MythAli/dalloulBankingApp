import styled from 'styled-components';
import Image from 'next/image';
import Link from 'next/link';

import MainButton from '../UI/Buttons/MainButton';

const SectionOneStyle = styled.div`
  margin-top: 4rem;

  .image {
    width: 100vw;
    height: 60vh;
    min-width: 100vw;
    overflow: hidden;

    img {
      width: 100vw;
      height: 60vh;
      object-fit: cover;
    }

    .overlay-content {
      font-size: 2rem;
      font-weight: bold;
      color: ${({ theme }) => theme.colors.primary};
      display: flex;
      align-items: center;
      position: absolute;
      top: 12rem;

      .deal {
        padding: 1rem;
        width: 50%;
        margin: 0 2rem;
        padding: 0, 5rem;
        background: hsla(0, 0%, 100%, 0.75);
        border-radius: 0.4rem;
      }

      .button {
        padding-right: 1rem;
      }
    }
  }

  @media (max-width: 1100px) {
    .image {
      height: 70vh;
      img {
        height: 70vh;
      }
      .overlay-content {
        top: 9rem;
        flex-direction: column;

        .deal {
          width: 80%;
        }

        .button {
          margin-top: 1rem;
        }
      }
    }
  }

  @media (max-width: 600px) {
    .image {
      height: 125vh;
      img {
        height: 125vh;
      }
      .overlay-content {
        top: 9rem;

        .deal {
          width: 100%;
        }

        .button {
          padding: 0.25rem 0.75rem;
          margin-top: 1rem;
          font-size: 75%;
        }
      }
    }
  }
`;

const SectionOne = () => {
  return (
    <SectionOneStyle>
      <div className='image'>
        <img
          src='/images/homePageMain.jpg'
          alt='Aerial View of City'
          width='852'
          height='480'
          // placeholder='blur'
          // blurDataURL='/images/homePageMain.jpg'
        />
        <div className='overlay-content'>
          <section className='deal'>
            <h1>
              Enjoy $100 When You Open A Dalloul Checking Acccount. Take The
              First Step To Launch Your Future.
            </h1>
          </section>
          <Link href='/sign-up' passHref>
            <MainButton className='button' as='a'>
              {'Open Account >>>'}
            </MainButton>
          </Link>
        </div>
      </div>
    </SectionOneStyle>
  );
};

export default SectionOne;
