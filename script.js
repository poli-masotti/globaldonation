
let doacoes = [];


document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
    renderizarTabela();
});




document.getElementById('form-doacao').addEventListener('submit', function(e) {
    e.preventDefault();

    const beneficiario = document.getElementById('beneficiario').value;
    const pais = document.getElementById('pais').value;
    const valor = document.getElementById('valor').value;
    const data = document.getElementById('data').value;
    const index = document.getElementById('index-doacao').value;

    if (beneficiario === "" || pais === "" || valor === "") {
        alert("Por favor, preencha todos os campos obrigatórios!");
        return;
    }

    if (index === "") {
        const novaDoacao = {
            beneficiario: beneficiario,
            pais: pais,
            valor: valor,
            data: data
        };
        doacoes.push(novaDoacao);
        alert("Doação cadastrada com sucesso!");
    } else {
        doacoes[index].beneficiario = beneficiario;
        doacoes[index].pais = pais;
        doacoes[index].valor = valor;
        doacoes[index].data = data;
        alert("Doação atualizada com sucesso!");
        document.getElementById('index-doacao').value = "";
        document.getElementById('btn-salvar').innerText = "Cadastrar";
    }

    salvarDados();
    renderizarTabela();
    limparFormulario();
});


function editarDoacao(index) {
    const doacao = doacoes[index];
    
    document.getElementById('beneficiario').value = doacao.beneficiario;
    document.getElementById('pais').value = doacao.pais;
    document.getElementById('valor').value = doacao.valor;
    document.getElementById('data').value = doacao.data;
    
    document.getElementById('index-doacao').value = index;
    document.getElementById('btn-salvar').innerText = "Atualizar";
    
    document.getElementById('nova-doacao').scrollIntoView({behavior: "smooth"});
}


function deletarDoacao(index) {
    if(confirm("Tem certeza que deseja excluir esta doação?")) {
        doacoes.splice(index, 1);
        salvarDados();
        renderizarTabela();
    }
}


document.getElementById('btn-cancelar').addEventListener('click', function() {
    limparFormulario();
});



function limparFormulario() {
    document.getElementById('form-doacao').reset();
    document.getElementById('index-doacao').value = "";
    document.getElementById('btn-salvar').innerText = "Cadastrar";
}

function renderizarTabela() {
    const tbody = document.querySelector('#tabela-doacoes tbody');
    tbody.innerHTML = "";

    doacoes.forEach((doacao, index) => {
        const tr = document.createElement('tr');
        
        tr.onclick = function() {
            editarDoacao(index);
        };

        tr.innerHTML = `
            <td>${doacao.beneficiario}</td>
            <td>${doacao.pais}</td>
            <td>R$ ${doacao.valor}</td>
            <td>${doacao.data}</td>
            <td>
                <button onclick="deletarDoacao(${index})" class="btn-delete">Excluir</button>
            </td>
        `;
        
        tbody.appendChild(tr);
    });
}


function salvarDados() {
    localStorage.setItem('doacoes', JSON.stringify(doacoes));
}


function carregarDados() {
    const dadosSalvos = localStorage.getItem('doacoes');
    if (dadosSalvos) {
        doacoes = JSON.parse(dadosSalvos);
    }
}


document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({behavior: "smooth"});
        }
    });
});


document.querySelector('.logo').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = "login.html";
});