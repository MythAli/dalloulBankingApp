module.exports = {
  reactStrictMode: true,
};

module.exports = {
  exportPathMap: async function (
    defaultPathMap,
    { dev, dir, outDir, distDir, buildId },
  ) {
    return {
      '/sign-in/forgot-password': { page: '/sign-in/forgot-password' },
      '/sign-in': { page: '/sign-in' },
      '/sign-up/personal': { page: '/sign-up/personal' },
      '/sign-up/identification': { page: '/sign-up/identification' },
      '/sign-up/address': { page: '/sign-up/address' },
      '/sign-up/account': { page: '/sign-up/account' },
      '/sign-up': { page: '/sign-up' },
      '/': { page: '/' },
    };
  },
};

module.exports = {
  images: {
    loader: 'imgix',
    path: '',
  },
};
