function rank(vitoria, derrota) {
    do {
        let classificacao = ""
        vitoria++
        derrota++
        saldoVitorias = vitoria - derrota
        if (saldoVitorias <= 10) {
            classificacao = "Ferro"
            
        }
        else if (saldoVitorias >= 11 && saldoVitorias <= 20) {
            classificacao = "Bronze"
            
        }
        else if (saldoVitorias >= 21 && saldoVitorias <= 50) {
            classificacao = "Prata"
            
        }
        else if (saldoVitorias >= 51 && saldoVitorias <= 80) {
            classificacao = "Ouro"
            
        }
        else if (saldoVitorias >= 81 && saldoVitorias <= 90) {
            classificacao = "Diamante"
            
        }
        else if (saldoVitorias >= 91 && saldoVitorias <= 100) {
            classificacao = "Lendário"
        }
        else {
            classificacao = "Imortal"
        }
        console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${classificacao}`)
    break
    }
    while (vitoria <= 101){
        return saldoVitorias
    }
}
partida = rank(120,10)