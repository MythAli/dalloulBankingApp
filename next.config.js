module.exports = {
  reactStrictMode: true,
};

module.exports = {
  exportPathMap: async function (
    defaultPathMap,
    { dev, dir, outDir, distDir, buildId },
  ) {
    return {
      '/': { page: '/' },
      '/sign-in': { page: '/sign-in' },
      '/sign-up': { page: '/sign-up' },
      '/sign-up/personal': { page: '/sign-up/personal' },
      '/sign-up/identification': { page: '/sign-up/identification' },
      '/sign-up/address': { page: '/sign-up/address' },
      '/sign-up/account': { page: '/sign-up/account' },
      '/sign-in/forgot-password': { page: '/sign-in/forgot-password' },
    };
  },
};

module.exports = {
  images: {
    loader: 'imgix',
    path: '',
  },
};
