

class Fila{ 
  tamanho = 10
  inicio = 0
  fim = 0
  total = 0
  vetor = []

  filavazia(){
    if(this.total === 0){
        return true
    }
    else{
        return false
    }
  }

  filacheia(){
    if(this.total >= this.tamanho){
        return true
    }
    else{
        return false
    }

  }

  enfileirar(elemento){
     if(!this.filacheia()){
        this.vetor[this.fim] = elemento
        this.fim += 1
        this.total += 1
        if(this.fim >= this.tamanho){
            this.fim = 0
        }
     }
     else{
        console.log("Fila Cheia")
     }
  }

  desenfileirar(){
      let desenfileirado = 0
      if(this.filavazia()){
        console.log("fila vazia!")
      } else{
        desenfileirado = this.vetor[this.inicio]
        this.inicio += 1
        this.total -= 1
        if(this.inicio >= this.tamanho){
            this.inicio = 0
          }
      }
      
      return desenfileirado
  }

  elementoInicio(){
     console.log("O primeiro elemento da fila é o "+ this.vetor[inicio])
  }

  mostrarFila(){
    let i, aux
    aux = this.inicio
     for(i = 1; i <= this.tamanho; i++ ){
        console.log("Elemento: "+this.vetor[aux]+" - posição: "+ i)
        
        aux++
     }
  }

}

const filaTeste = new Fila()

for(let i = 0; i < 10; i++){
    filaTeste.enfileirar(i + 1)
    
}
filaTeste.mostrarFila()
filaTeste.desenfileirar()
filaTeste.mostrarFila()