import React from 'react';

function Footer({ props }) {
  return (
    <footer className="bg-gray-800 text-white p-4">
      <p>&copy; {new Date().getFullYear()}. All rights reserved.</p>
    </footer>
  );
}

Footer.propTypes = {};

export default Footer;