import React, { useState } from 'react';
import Cadastro from './components/Cadastro';
import Admin from './components/Admin';
import './style.css';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div>
      {isAdmin ? <Admin /> : <Cadastro setIsAdmin={setIsAdmin} />}
    </div>
  );
}
