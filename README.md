# Atividade Pratica 1 - Data de Nascimento

Aplicativo mobile desenvolvido em React Native com TypeScript para calcular a idade exata de um paciente em anos, meses e dias, além de classificar a sua respectiva faixa etária. 

Este projeto foi construído como parte das atividades da disciplina de Programação para Dispositivos Móveis II (5º Semestre) da Faculdade de Tecnologia de Itaquera, sob a orientação do professor Jeferson de Souza Dias.

## Funcionalidades

* Entrada Formatada: Campo de texto com máscara automática para datas (DD/MM/AAAA) e teclado numérico.
* Cálculo Preciso: Utiliza o objeto Date nativo do JavaScript para calcular anos, meses e dias de vida exatos, garantindo a precisão exigida sem o uso de quebras decimais.
* Classificação Etária:
  * Jovens: Indivíduos de até 19 anos.
  * Adultos: Indivíduos com idade entre 20 e 59 anos.
  * Idosos: Indivíduos de 60 anos em diante.
* Prevenção de Erros: Bloqueia o cálculo caso a data esteja incompleta e emite alertas para datas inválidas ou no futuro.

## Tecnologias Utilizadas

* React Native
* Expo (SDK 54.0.0)
* TypeScript

## Estrutura do Projeto

Para manter a organização e seguir as boas práticas recomendadas na atividade, o código fonte foi modularizado da seguinte forma:

* App.tsx: Arquivo raiz (Ponto de entrada da aplicação).
* src/screens/CalculadoraScreen.tsx: Arquivo contendo a tela principal e única do projeto.
* src/utils/calculadoraDeDatas.ts: Arquivo responsável pela lógica de cálculo de datas e tipagens.

## Como Executar Localmente

1. Certifique-se de ter o Node.js instalado.
    - ` node -v `
2. Clone o repositório ou baixe os arquivos.
    - ` git clone https://github.com/d-Jhon-b/PGM_II_Atv_pratica_dataDeNascimento.git `
3. Abra o terminal na pasta do projeto e instale as dependências executando o comando: npm install
    - (Atalho para abrir terminal no VSCode) No teclado use ctrl + ' 
    - ` npm install `
4. Inicie o servidor do Expo executando o comando: npx expo start
    - ` npm start ` 
5. Pressione a tecla "a" no terminal para abrir o aplicativo no emulador do Android Studio.

---

## Como executar de forma remota(Snack)

1. Certifique-se de ter acesso a internet.
2. Acesse o link:
    - ` https://snack.expo.dev/@d-jhon-b/atividadedatadenascimento_final?platform=web `

    
Autor: Jhon Deyvid Quispe Mamani