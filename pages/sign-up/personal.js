import { useRouter } from 'next/router';

import SignUp from '../../components/SignUp/SignUp';
import Personal from '../../components/SignUp/routes/Personal';
import findMainPath from '../../utils/findMainPath';

const PersonalPage = () => {
  const router = useRouter();
  const mainPath = findMainPath(useRouter);
  const targetPath = `${mainPath}/identification`;

  const routingHandler = () => {
    router.push(targetPath);
  };

  return (
    <SignUp>
      <Personal onNext={routingHandler} />
    </SignUp>
  );
};

export const getStaticProps = async () => {
  return {
    props: {},
  };
};

export default PersonalPage;
