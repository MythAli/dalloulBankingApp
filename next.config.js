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
