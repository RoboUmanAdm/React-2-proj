import React from 'react';
import { BsCalendar3, BsCalendar4Week } from 'react-icons/bs';
import { IoTodayOutline } from 'react-icons/io5';

function Header({ props }) {
  return (
    <header>
      <nav className="flex justify-between items-center bg-gray-800 text-white p-4">
        <a className="flex items-center gap-2 font-bold text-lg">Main</a>
        <a className="flex items-center gap-2 font-bold text-lg">
          <BsCalendar3 />
          <span>Month</span>
        </a>
        <a className="flex items-center gap-2 font-bold text-lg">
          <BsCalendar4Week />
          <span>Week</span>
        </a>
        <a className="flex items-center gap-2 font-bold text-lg">
          <IoTodayOutline />
          <span>Day</span>
        </a>
      </nav>
    </header>
  );
}

Header.propTypes = {};

export default Header;