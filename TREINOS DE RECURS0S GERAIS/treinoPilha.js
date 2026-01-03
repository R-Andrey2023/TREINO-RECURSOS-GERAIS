class Pilha{
    constructor(vetor, topo, registro){
      this.vetor = []
    }

    empilhar(registro){
        this.vetor.push(registro)
    } 

   mostrarPilha(){
    console.log(this.vetor)
   }

   desempilhar(){
    let vetorAgora = this.vetor.length -1
    if(vetorAgora === -1){
    console.log("a pilha está vazia, não é possível desempilhar!")
   }
   else {
     console.log("Você desempilhou o "+ this.vetor[vetorAgora])
     
     this.vetor.pop()
   }
 }

}

const pilha1 = new Pilha()
pilha1.empilhar(20)
pilha1.empilhar(10)
pilha1.empilhar(15)
pilha1.empilhar(17)


pilha1.desempilhar()

