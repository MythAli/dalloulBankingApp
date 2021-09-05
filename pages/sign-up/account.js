import SignUp from '../../components/SignUp/SignUp';
import Account from '../../components/SignUp/routes/Account';

const AccountPage = () => {
  return (
    <SignUp>
      <Account />
    </SignUp>
  );
};

export const getStaticProps = async () => {
  return {
    props: {},
  };
};

export default AccountPage;
