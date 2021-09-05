import { useRouter } from 'next/router';
import { useEffect } from 'react';

const SignUpPage = () => {
  const router = useRouter();
  const path = router.pathname;

  useEffect(() => {
    router.push(`${path}/personal`);
  });

  return <></>;
};

export default SignUpPage;
