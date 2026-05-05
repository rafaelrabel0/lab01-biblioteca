// Aqui eu criei a classe Livro com as informações de cada livro
class Livro {
  // codigo serve pra identificar o livro
  public codigo: number;
  // titulo é o nome do livro
  public titulo: string;
  // autor é quem escreveu o livro
  public autor: string;
  // disponivel diz se o livro pode ser emprestado ou não
  public disponivel: boolean;

  // o construtor recebe os valores e coloca dentro do objeto
  constructor(codigo: number, titulo: string, autor: string, disponivel: boolean = true) {
    this.codigo = codigo;
    this.titulo = titulo;
    this.autor = autor;
    this.disponivel = disponivel;
  }
}

// Essa classe é a Biblioteca, ela guarda os livros e tem as funções pra mexer com eles
class Biblioteca {
  // o acervo é a lista de livros (private pq não quero deixar mexer direto de fora)
  private acervo: Livro[] = [];

  // função pra adicionar um livro novo no acervo
  public adicionarLivro(livro: Livro): void {
    // primeiro eu vejo se já existe um livro com esse código
    const existente = this.acervo.find(l => l.codigo === livro.codigo);
    if (existente) {
      // se já existe, dá erro
      throw new Error(`Livro com código ${livro.codigo} já cadastrado.`);
    }
    // se não existe, eu adiciono no array
    this.acervo.push(livro);
  }

  // função pra registrar empréstimo (deixa o livro indisponível)
  public registrarEmprestimo(codigo: number): void {
    // procuro o livro pelo código
    const livro = this.acervo.find(l => l.codigo === codigo);
    if (!livro) {
      // se não achou, dá erro
      throw new Error(`Livro com código ${codigo} não encontrado.`);
    }
    if (!livro.disponivel) {
      // se já tá emprestado, dá erro também
      throw new Error(`Livro "${livro.titulo}" já está emprestado.`);
    }
    // se chegou aqui, marca como indisponível
    livro.disponivel = false;
  }

  // função pra ver se o livro tá disponível ou não
  public consultarDisponibilidade(codigo: number): boolean {
    const livro = this.acervo.find(l => l.codigo === codigo);
    if (!livro) {
      throw new Error(`Livro com código ${codigo} não encontrado.`);
    }
    // retorna true ou false
    return livro.disponivel;
  }
}

// ---- Funções pra testar ----

// função que cria 3 livros e adiciona na biblioteca
function cadastrarLivros(biblioteca: Biblioteca): void {
  biblioteca.adicionarLivro(new Livro(1, "Dom Casmurro", "Machado de Assis"));
  biblioteca.adicionarLivro(new Livro(2, "1984", "George Orwell"));
  biblioteca.adicionarLivro(new Livro(3, "O Hobbit", "J.R.R. Tolkien"));
  console.log("Livros cadastrados com sucesso.");
}

// função que faz o empréstimo de um livro
function testarEmprestimo(biblioteca: Biblioteca, codigo: number): void {
  biblioteca.registrarEmprestimo(codigo);
  console.log(`Empréstimo registrado para o livro código ${codigo}.`);
}

// função que mostra se o livro tá disponível
function testarConsulta(biblioteca: Biblioteca, codigo: number): void {
  const disponivel = biblioteca.consultarDisponibilidade(codigo);
  console.log(`Livro ${codigo}: ${disponivel ? "Disponível" : "Indisponível"}`);
}

// Aqui é onde o programa começa a rodar
const biblioteca = new Biblioteca();
cadastrarLivros(biblioteca);
testarEmprestimo(biblioteca, 2);
testarConsulta(biblioteca, 1);
testarConsulta(biblioteca, 2);
