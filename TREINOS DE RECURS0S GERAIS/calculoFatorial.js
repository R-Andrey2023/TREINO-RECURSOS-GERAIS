
//RECURSÃO COM CAUDA - CÁLCULO DO FATORIAL - FUNÇÃO COM RETURN
function  fatorial(n){
   if(n === 0){
    return 1 
   } else{
    return n * fatorial(n-1)
   }
}

console.log(fatorial(7))

//RECURSÃO SEM CAUDA -CÁLCULO DO FATORIAL - FUNÇÃO SEM RETURN (SÃO CHAMADAS DE PROCEDIMENTO)
function noTailFat(n, f){
  if(n > 1){
    noTailFat(n - 1, f * n)
  }else{
    console.log("o fatorial é " + f)
  }
}

noTailFat(7, 1)


function dobrarAte20(n, d){
     if(n = 20){
       console.log("A recursão atingiu o 20")
     }else{
       dobrarAte20(n, n*d)
     }
}

dobrarAte20(1,2)
