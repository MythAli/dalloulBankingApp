import { ThemeProvider } from 'styled-components';
import Head from 'next/head';
import { Fragment } from 'react';

import { GlobalStyles, mainTheme } from '../public/styles/global-styles';
import Layout from '../components/Layout/Layout';

function MyApp({ Component, pageProps }) {
  return (
    <Fragment>
      <Head>
        <meta charSet='UTF-8' />
        <meta name='author' content='Ali Dalloul' />
        <meta name='keywords' content='HTML, CSS, JavaScript' />
        <meta name='viewport' content='initial-scale=1.0, width=device-width' />
        <meta name='description' content='Dalloul Banking WebPage' />
        <title>Dalloul</title>
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin />
        <link
          href={
            'https://fonts.googleapis.com/css2?family=STIX+Two+Text:wght@500&display=swap'
          }
          rel='stylesheet'
        />
      </Head>
      <GlobalStyles />
      <ThemeProvider theme={mainTheme}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </Fragment>
  );
}

export default MyApp;
