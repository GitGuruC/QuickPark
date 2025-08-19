// components/layout/PageLayout.js
import React from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import './PageLayout.css';

function PageLayout({ children }) {
  return (
    <div className="page-layout">
      <Header />
      <main className="page-content owners-main">{children}</main>
      <Footer />
    </div>
  );
}

export default PageLayout;
