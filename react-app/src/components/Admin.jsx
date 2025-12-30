import React, { useState, useEffect } from 'react';

export default function Admin() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('usuarios')) || [];
    setUsuarios(storedUsers);
  }, []);

  return (
    <div className="container">
      <div className="header"><h2>Painel Admin</h2></div>
      <table width="100%" border="0" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Idade</th>
            <th>Cargo</th>
            <th>Telefone</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nome}</td>
              <td>{u.idade}</td>
              <td>{u.cargo}</td>
              <td>{u.telefone}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
