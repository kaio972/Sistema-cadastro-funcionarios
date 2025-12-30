const btnSalvar = document.querySelector('.salvar');
const btnCancelar = document.querySelector('.cancelar');
const progress = document.querySelector('.progress');

btnSalvar.addEventListener('click', () => {
    const codigo = document.getElementById('codigo').value.trim();
    const nome = document.getElementById('nome').value.trim();
    const idade = Number(document.getElementById('idade').value);
    const cargo = document.getElementById('cargo').value;
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!codigo || !nome || !idade || !cargo || !telefone || !email) {
        alert('Preencha todas as informações corretamente.');
        return;
    }

    if (idade < 18 || idade > 60) {
        alert('Idade inválida. Permitido apenas entre 18 e 60 anos.');
        return;
    }

    const apenasNumeros = telefone.replace(/\D/g, '');
    if (apenasNumeros.length < 10) {
        alert('Preencha um telefone válido.');
        return;
    }

    // 🔐 Regras de código + cargo
    if (codigo === '1234' && cargo !== 'funcionario') {
        alert('Você não tem permissão de administrador.');
        return;
    }

    if (codigo === '2010' && cargo !== 'admin') {
        alert('Este código não está disponível para esse cargo.');
        return;
    }

    if (codigo !== '1234' && codigo !== '2010') {
        alert('Código inválido.');
        return;
    }

    // 💾 Salvar no localStorage
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    const novoUsuario = {
        id: usuarios.length + 1,
        nome,
        idade,
        cargo,
        telefone,
        email
    };

    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    // ✅ Animação
    progress.style.display = 'block';

    setTimeout(() => {
        progress.style.display = 'none';
        document.querySelector('.form').reset();

        if (cargo === 'admin') {
            window.location.href = 'admin.html';
        } else {
            alert('Usuário cadastrado com sucesso.');
        }
    }, 1500);
});

// ❌ Cancelar
btnCancelar.addEventListener('click', () => {
    document.querySelector('.form').reset();
});