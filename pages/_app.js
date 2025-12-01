import React from 'react';
import { AppProvider } from '../context/AppContext';
import Sidebar from './components/Sidebar';
import 'antd/dist/antd.css';

function MyApp({ Component, pageProps }) {
  return (
    <AppProvider>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ marginLeft: '200px', width: '100%' }}>
          <Component {...pageProps} />
        </div>
      </div>
    </AppProvider>
  );
}

export default MyApp;