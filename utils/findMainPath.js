const findMainPath = useRouter => {
  const router = useRouter();
  const currentPath = router.pathname;
  return currentPath.slice(0, currentPath.lastIndexOf('/'));
};

export default findMainPath;
