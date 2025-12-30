const lista = document.getElementById('listaUsuarios');

// pega usuários do localStorage
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

// se não tiver ninguém cadastrado
if (usuarios.length === 0) {
    lista.innerHTML = `
        <tr>
            <td colspan="5" style="text-align:center;">
                Nenhum usuário cadastrado.
            </td>
        </tr>
    `;
} else {
    usuarios.forEach(user => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${user.id}</td>
            <td>${user.nome}</td>
            <td>${user.cargo}</td>
            <td>${user.telefone}</td>
            <td>${user.email}</td>
        `;

        lista.appendChild(tr);
    });
}
