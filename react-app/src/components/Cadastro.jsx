import React, { useState } from "react";

export default function Cadastro({ setIsAdmin }) {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [cargo, setCargo] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [codigo, setCodigo] = useState('');
  const [progress, setProgress] = useState(false);

  const handleSalvar = () => {
    // Validação completa
    if (!nome || !idade || !cargo || !telefone || !email || !codigo) {
      alert('Preencha todas as informações corretamente.');
      return;
    }

    const idadeNum = Number(idade);
    if (idadeNum < 18 || idadeNum > 60) {
      alert('Idade inválida. Permitido entre 18 e 60 anos.');
      return;
    }

    const telNumeros = telefone.replace(/\D/g, '');
    if (telNumeros.length < 10 || telNumeros.length > 12) {
      alert('Telefone inválido. Use entre 10 e 12 números.');
      return;
    }

    // Validação de código x cargo
    if ((codigo === '1234' && cargo !== 'funcionario') ||
        (codigo === '2010' && cargo !== 'admin')) {
      alert('Código não corresponde ao cargo selecionado.');
      return;
    }

    if (codigo !== '1234' && codigo !== '2010') {
      alert('Código inválido. Use 1234 para funcionário ou 2010 para admin.');
      return;
    }

    setProgress(true);

    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const novoUsuario = {
      id: usuarios.length + 1,
      nome,
      idade: idadeNum,
      cargo,
      telefone: telNumeros,
      email
    };
    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    setTimeout(() => {
      setProgress(false);
      if (codigo === '2010') {
        setIsAdmin(true); // redireciona para admin
      } else {
        alert('Usuário cadastrado com sucesso!');
        setNome('');
        setIdade('');
        setCargo('');
        setTelefone('');
        setEmail('');
        setCodigo('');
      }
    }, 1500);
  };

  const handleCancelar = () => {
    setNome('');
    setIdade('');
    setCargo('');
    setTelefone('');
    setEmail('');
    setCodigo('');
  };

  return (
    <div className="container">
      <div className="header"><h2>Cadastro de Funcionários</h2></div>
      <form className="form">
        <div className="row">
          <div className="field">
            <label>Código do usuário</label>
            <input type="text" value={codigo} onChange={e => setCodigo(e.target.value)} />
          </div>
          <div className="field">
            <label>Nome</label>
            <input type="text" value={nome} onChange={e => setNome(e.target.value)} />
          </div>
          <div className="field">
            <label>Idade</label>
            <input type="number" value={idade} onChange={e => setIdade(e.target.value)} />
          </div>
          <div className="field">
            <label>Cargo</label>
            <select value={cargo} onChange={e => setCargo(e.target.value)}>
              <option value="">Selecione</option>
              <option value="funcionario">Funcionário</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
        </div>

        <div className="row">
          <div className="field">
            <label>Telefone</label>
            <input type="text" value={telefone} onChange={e => setTelefone(e.target.value)} placeholder="Somente números" />
          </div>
          <div className="field full">
            <label>E-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="email@email.com" />
          </div>
        </div>

        <div className="buttons">
          <button type="button" className="btn salvar" onClick={handleSalvar}>💾 Salvar</button>
          <button type="button" className="btn cancelar" onClick={handleCancelar}>❌ Cancelar</button>
        </div>
      </form>

      {progress && <div className="progress">Usuário cadastrado com sucesso!</div>}
    </div>
  );
}
