const alunos = [
    {nome: 'Angela', nota: 6.1},
    {nome: 'Gustavo', nota: 7.8},
    {nome:'João', nota: 3.5},
    {nome: 'Maria', nota: 10},
]

const aprovados = alunos.filter(alunos => alunos.nota >= 6);

console.log(aprovados);