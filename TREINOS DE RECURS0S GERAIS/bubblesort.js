//ordenação pelo método bubble sort
var lista = [5,2,4,1,3,10,8,7,9,0,6,15,13]
var bubbleSort = null
var n = lista.length
for(let x = 0; x < n ;x++){
    for(let i = 0; i < n ;i++){
        if(lista[i] > lista[i+1]){
            bubbleSort = lista[i]
            lista[i] = lista[i+1]
            lista[i+1] = bubbleSort
        }
    }
}

console.log(bubbleSort)
console.log(lista)
