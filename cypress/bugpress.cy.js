describe('Testes da BugBank App', () => {

  const baseUrl = 'https://bugbank.netlify.app';
  const email = `user${Date.now()}@test.com`;
  const senha = '123456';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

o
  it('Login com credenciais inválidas', () => {
    cy.get('[name="email"]').type('usuario@invalido.com');
    cy.get('[name="password"]').type('senhaerrada');
    cy.contains('Acessar').click();
    cy.contains('Usuário ou senha inválido').should('be.visible');
  });


  it('Registrar novo usuário com saldo e validar login', () => {
    cy.contains('Registrar').click();
    cy.get('.card__register').should('be.visible');
    cy.get('[name="email"]').type(email);
    cy.get('[name="name"]').type('Usuário Teste');
    cy.get('[name="password"]').type(senha);
    cy.get('[name="passwordConfirmation"]').type(senha);
    cy.get('#toggleAddBalance').click(); // Ativa saldo
    cy.contains('Cadastrar').click();

    cy.contains('foi criada com sucesso').should('be.visible');
    cy.contains('Fechar').click();

    cy.get('[name="email"]').type(email);
    cy.get('[name="password"]').type(senha);
    cy.contains('Acessar').click();
    cy.contains('Saldo disponível').should('be.visible');
  });


  it('Registrar novo usuário sem saldo e validar login', () => {
    const email2 = `nosaldo${Date.now()}@test.com`;
    cy.contains('Registrar').click();
    cy.get('[name="email"]').type(email2);
    cy.get('[name="name"]').type('SemSaldo');
    cy.get('[name="password"]').type(senha);
    cy.get('[name="passwordConfirmation"]').type(senha);
    cy.contains('Cadastrar').click();

    cy.contains('foi criada com sucesso').should('be.visible');
    cy.contains('Fechar').click();

    cy.get('[name="email"]').type(email2);
    cy.get('[name="password"]').type(senha);
    cy.contains('Acessar').click();
    cy.contains('Saldo disponível').should('be.visible');
  });


  it('Tentar registrar usuário sem email', () => {
    cy.contains('Registrar').click();
    cy.get('[name="name"]').type('SemEmail');
    cy.get('[name="password"]').type(senha);
    cy.get('[name="passwordConfirmation"]').type(senha);
    cy.contains('Cadastrar').click();
    cy.contains('Informe um e-mail válido').should('be.visible');
  });

  it('Tentar registrar usuário com email inválido', () => {
    cy.contains('Registrar').click();
    cy.get('[name="email"]').type('invalidoemail');
    cy.get('[name="name"]').type('TesteEmail');
    cy.get('[name="password"]').type(senha);
    cy.get('[name="passwordConfirmation"]').type(senha);
    cy.contains('Cadastrar').click();
    cy.contains('Informe um e-mail válido').should('be.visible');
  });


  it('Transferência válida entre contas', () => {
    cy.get('[name="email"]').type(email);
    cy.get('[name="password"]').type(senha);
    cy.contains('Acessar').click();
    cy.contains('Saldo disponível').should('be.visible');


    cy.get('.styles__ContainerAccountTransaction__1L4Pz p')
      .first()
      .invoke('text')
      .then((contaTexto) => {
        const conta = contaTexto.split('-')[0].trim();
        cy.contains('Transferência').click();
        cy.get('[name="accountNumber"]').type(conta);
        cy.get('[name="digit"]').type('0');
        cy.get('[name="transferValue"]').type('10');
        cy.get('[name="description"]').type('Transferência teste');
        cy.contains('Transferir agora').click();
        cy.contains('Transferência realizada com sucesso').should('be.visible');
      });
  });

  it('Tentar transferir para conta inválida', () => {
    cy.get('[name="email"]').type(email);
    cy.get('[name="password"]').type(senha);
    cy.contains('Acessar').click();
    cy.contains('Transferência').click();
    cy.get('[name="accountNumber"]').type('9999');
    cy.get('[name="digit"]').type('9');
    cy.get('[name="transferValue"]').type('10');
    cy.get('[name="description"]').type('Conta inválida');
    cy.contains('Transferir agora').click();
    cy.contains('Conta inválida ou inexistente').should('be.visible');
  });
});
