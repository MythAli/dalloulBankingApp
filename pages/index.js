import styled from 'styled-components';

import SectionOne from '../components/Home/SectionOne';
import CreditCard from '../components/Home/CreditCard';

const HomePageStyle = styled.div`
  .card {
    /* margin: 6rem 0; */
    /* margin-left: 38%; */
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
