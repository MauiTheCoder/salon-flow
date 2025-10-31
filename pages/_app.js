import '../styles/globals.css';
import Layout from '../Components/Layout';
import { ToastProvider } from '../Components/ui/toast';

function MyApp({ Component, pageProps }) {
  return (
    <ToastProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ToastProvider>
  );
}

export default MyApp;
