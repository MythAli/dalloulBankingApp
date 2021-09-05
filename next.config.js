module.exports = {
  reactStrictMode: true,
};

module.exports = {
  exportPathMap: async function (
    defaultPathMap,
    { dev, dir, outDir, distDir, buildId },
  ) {
    return {
      '/sign-in/forgot-password': { page: '/sign-in/forgot-password.html' },
      '/sign-in': { page: '/sign-in.html' },
      '/sign-up/personal': { page: '/sign-up/personal.html' },
      '/sign-up/identification': { page: '/sign-up/identification.html' },
      '/sign-up/address': { page: '/sign-up/address.html' },
      '/sign-up/account': { page: '/sign-up/account.html' },
      '/sign-up': { page: '/sign-up.html' },
      '/': { page: '/index.html' },
    };
  },
};

module.exports = {
  images: {
    loader: 'imgix',
    path: '',
  },
};
