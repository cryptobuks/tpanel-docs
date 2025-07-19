import React from 'react';
import Layout from '@theme-original/Layout';
import CustomerService from '@site/src/components/CustomerService';

export default function LayoutWrapper(props) {
  return (
    <>
      <Layout {...props} />
      <CustomerService />
    </>
  );
} 