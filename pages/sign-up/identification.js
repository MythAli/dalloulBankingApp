import { useRouter } from 'next/router';

import SignUp from '../../components/SignUp/SignUp';
import Identification from '../../components/SignUp/routes/Identification';
import findMainPath from '../../utils/findMainPath';

const IdentificationPage = () => {
  const router = useRouter();
  const mainPath = findMainPath(useRouter);
  const targetPath = `${mainPath}/address`;

  const routingHandler = () => {
    router.push(targetPath);
  };

  return (
    <SignUp>
      <Identification onNext={routingHandler} />
    </SignUp>
  );
};

export const getStaticProps = async () => {
  return {
    props: {},
  };
};

export default IdentificationPage;
