import { useRouter } from 'next/router';

const SignUpPage = () => {
  const router = useRouter();
  const path = router.pathname;

  router.push(`${path}/personal`);
  return <></>;
};

export default SignUpPage;
