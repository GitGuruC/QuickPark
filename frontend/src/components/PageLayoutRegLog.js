// components/layout/PageLayout.js
import React from 'react';
import Header from '../components/header/HeaderLogReg';
import Footer from '../components/footer/Footer';
import './PageLayout.css';

function PageLayout({ children }) {
  return (
    <div className="page-layout">
      <Header />
      <main className="page-content-reglog">{children}</main>
      <Footer />
    </div>
  );
}

export default PageLayout;
