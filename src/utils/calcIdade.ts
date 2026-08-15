export type FaixaEtaria = 'Jovem' | 'Adulto' | 'Idoso' | '';

export interface ResultadoIdade {
  anos: number;
  meses: number;
  dias: number;
  faixaEtaria: FaixaEtaria;
}

export const calcularIdadeCompleta = (dataNascimentoStr: string): ResultadoIdade | null => {
  const partes = dataNascimentoStr.split('/');
  if (partes.length !== 3) return null;

  const dia = parseInt(partes[0], 10);
  const mes = parseInt(partes[1], 10) - 1; 
  const ano = parseInt(partes[2], 10);

  const dataNascimento = new Date(ano, mes, dia);
  const dataAtual = new Date();

  if (isNaN(dataNascimento.getTime()) || dataNascimento > dataAtual) return null;

  let anos = dataAtual.getFullYear() - dataNascimento.getFullYear();
  let meses = dataAtual.getMonth() - dataNascimento.getMonth();
  let dias = dataAtual.getDate() - dataNascimento.getDate();

  if (dias < 0) {
    meses--;
    const ultimoDiaMesAnterior = new Date(dataAtual.getFullYear(), dataAtual.getMonth(), 0).getDate();
    dias += ultimoDiaMesAnterior;
  }

  if (meses < 0) {
    anos--;
    meses += 12;
  }

  let faixaEtaria: FaixaEtaria = 'Jovem'; 
  if (anos >= 20 && anos <= 59) {
    faixaEtaria = 'Adulto'; 
  } else if (anos >= 60) {
    faixaEtaria = 'Idoso'; 
  }

  return { anos, meses, dias, faixaEtaria };
};

export const mascararData = (valor: string) => {
  return valor
    .replace(/\D/g, '') 
    .replace(/(\d{2})(\d)/, '$1/$2') 
    .replace(/(\d{2})(\d)/, '$1/$2') 
    .replace(/(\d{4})\d+?$/, '$1'); 
};