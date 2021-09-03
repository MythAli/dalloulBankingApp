import styled from 'styled-components';
import Cards from 'react-credit-cards';
import Tilt from 'react-tilt';
import Image from 'next/image';
import 'react-credit-cards/es/styles-compiled.css';

const CreditCardStyle = styled.div`
  .rccs__card {
    margin: 6rem 0;
    position: relative; // fixing misalignment.
    left: -28.5%; // fixing misalignment.
  }
  .rccs__card--front {
    height: 18rem;
    width: 28.5rem;
    color: ${({ theme }) => theme.colors.secondary};
    .rccs__card__background,
    .rccs__card--mastercard .rccs__card__background {
      background: linear-gradient(
        var(--credit_card_secondary),
        var(--primary_color) 55%,
        var(--credit_card_secondary)
      );
    }
    .rccs__issuer {
      top: 5%;
      background-size: 5rem;
    }

    .rccs__expiry__valid,
    .rccs__expiry__value {
      font-size: 1.65rem;
    }

    .rccs--filled {
      font-size: 1.75rem;
    }
    .rccs__chip {
      background-size: 3rem;
      width: 3rem;
      height: 3rem;
    }
  }
  .image {
    position: relative;
    top: -16rem;
    left: -1rem;
    width: 12.5rem;
    height: 3rem;
    min-width: 8rem;
    border-radius: 100%;
    overflow: hidden;
    cursor: pointer;
    margin: 0 auto;

    img {
      width: 12.5rem;
      height: 3rem;
      object-fit: contain;
    }
  }

  @media (max-width: 600px) {
    .rccs__card {
      margin: 6rem 0;
      position: relative; // fixing misalignment.
      left: -2.5%; // fixing misalignment.
    }
    .rccs__card--front {
      height: 12rem;
      width: 19rem;
      .rccs__issuer {
        top: 10%;
        background-size: contain;
      }

      .rccs__expiry__valid,
      .rccs__expiry__value {
        font-size: 1rem;
      }

      .rccs--filled {
        font-size: 1rem;
      }
      .rccs__chip {
        background-size: contain;
        width: 2.5rem;
        height: 1.7rem;
      }
    }
    .image {
      width: 8.3rem;
      height: 2rem;
      min-width: 8.3rem;

      img {
        width: 8.3rem;
        height: 2rem;
      }
    }
  }
`;

const CreditCard = ({ className }) => {
  return (
    <Tilt
      className={className}
      options={{
        reverse: false,
        max: 35,
        perspective: 1000,
        scale: 1.1,
        speed: 600,
        transition: true,
        axis: null,
        reset: true,
        easing: 'cubic-bezier(.03,.98,.52,.99)',
      }}
    >
      <CreditCardStyle
        css={`
          --primary_color: ${({ theme }) => theme.colors.primary};
          --credit_card_secondary: ${({ theme }) =>
            theme.colors.creditCardSecondary};
        `}
      >
        <Cards
          cvc='111'
          expiry='01/24'
          // focused=''
          name='Ali Dalloul'
          number='5555555555555555'
        />
        <section className='image'>
          <img
            src='/images/dalloulLogoOpposite.png'
            alt='Dalloul Banking Logo'
            width='500'
            height='500'
            // quality='100'
          />
        </section>
      </CreditCardStyle>
    </Tilt>
  );
};

export default CreditCard;
