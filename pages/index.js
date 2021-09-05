import styled from 'styled-components';

import SectionOne from '../components/Home/SectionOne';
import CreditCard from '../components/Home/CreditCard';

const HomePageStyle = styled.div`
  .card {
    /* */
  }
`;

const HomePage = props => {
  return (
    <HomePageStyle>
      <SectionOne />
      <CreditCard className='card' />
    </HomePageStyle>
  );
};

export default HomePage;
