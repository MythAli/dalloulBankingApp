import { useRouter } from 'next/router';

import SignUp from '../../components/SignUp/SignUp';
import Address from '../../components/SignUp/routes/Address';
import findMainPath from '../../utils/findMainPath';

const AddressPage = () => {
  const router = useRouter();
  const mainPath = findMainPath(useRouter);
  const targetPath = `${mainPath}/account`;

  const routingHandler = () => {
    router.push(targetPath);
  };

  return (
    <SignUp>
      <Address onNext={routingHandler} />
    </SignUp>
  );
};

export const getStaticProps = async () => {
  return {
    props: {},
  };
};

export default AddressPage;
