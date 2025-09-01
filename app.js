document.getElementById('buscar').addEventListener('click', () => {
    const produto = document.getElementById('produto').value.trim();
    const tbody = document.querySelector('#resultados tbody');
    tbody.innerHTML = '';

    if(!produto) {
        alert('Digite um produto!');
        return;
    }

    // Simulação de dados (substituir pela API real depois)
    const dadosSimulados = [
        {titulo: produto + ' A', preco: 'R$ 50,00'},
        {titulo: produto + ' B', preco: 'R$ 60,00'},
        {titulo: produto + ' C', preco: 'R$ 45,00'}
    ];

    dadosSimulados.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${item.titulo}</td><td>${item.preco}</td>`;
        tbody.appendChild(tr);
    });
});