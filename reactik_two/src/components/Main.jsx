import { useState } from 'react';
import { FaRegCalendarPlus } from 'react-icons/fa';
import AddForm from './AddForm';

function Main() {
  const [modalOpen, setModalOpen] = useState(false);
  
  return (
    <main>
      {modalOpen && (<AddForm open={setModalOpen} />)}
      <button onClick={() => setModalOpen(true)}><FaRegCalendarPlus /></button>
    </main>
  );
}

Main.propTypes = {};

export default Main;