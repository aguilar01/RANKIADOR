function rankiador(vitorias, derrotas) {
    const saldoPartidas = vitorias - derrotas;
    let nome = "";

   while (vitorias){ 
    if(vitorias <= 10) {
        nome = "Ferro";
        break;
    } else if(vitorias >= 11 && vitorias <= 20) {
        nome = "Bronze";
        break;
    } else if(vitorias >= 21 && vitorias <= 50) {
        nome = "Prata";
        break;
    } else if(vitorias >= 51 && vitorias <= 80) {
        nome = "Ouro";
        break;
    } else if(vitorias >= 81 && vitorias <= 90) {
        nome = "Diamante";
        break;
    } else if(vitorias >= 91 && vitorias <= 100) {
        nome = "Lendário";
        break;
    } else if(vitorias >= 101) {
        nome = "Imortal";
        break;
    } else {
        nome = "Sem classificação";
        break;
    } 
    
}
    console.log(`O seu herói tem saldo de: ${saldoPartidas} está no nível ${nome}`);
}


rankiador(55, 20);