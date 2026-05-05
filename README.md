# LAB01 - Sistema de Gerenciamento de Biblioteca

Esse é meu primeiro exercício de TypeScript com classes. Fiz um sisteminha simples pra
cadastrar livro, emprestar e consultar se tá disponível.

## Como rodar

Primeiro instalei o ts-node pra conseguir rodar arquivo .ts direto:

```bash
npm install
npm start
```

Se preferir rodar sem o npm start dá pra fazer assim:

```bash
npx ts-node biblioteca.ts
```

## O que o programa faz

- Cadastra 3 livros (Dom Casmurro, 1984 e O Hobbit)
- Faz o empréstimo do livro 2 (1984)
- Consulta a disponibilidade do livro 1 e do livro 2 pra mostrar a diferença

## Observações

- Usei `private` no acervo pra não deixar mexer direto de fora da classe (encapsulamento que aprendi na aula).
- Coloquei tratamento de erro com `throw new Error` pra quando o livro não existe ou já tá emprestado.
- Tipei tudo (parâmetros e retornos) como pediu no exercício.
