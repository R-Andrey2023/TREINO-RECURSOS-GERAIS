


//método de ordenação quick sort
var lista = [5,2,4,1,3,10,8,7,9,0,6,15,13]

function particionar(firstIndex, lastIndex, list){
    let j = firstIndex  - 1
    let temp, aux = list[lastIndex]
    for(let i = firstIndex; i <= lastIndex; i++){
        if(list[i] <= aux){
            j++
            temp = list[i]
            list[i] = list[j]
            list[j] = temp
        }
    }
    return j
}

function quickSort(firstIndex, lastIndex, list){
    let x
    if(firstIndex < lastIndex){
        x = particionar(firstIndex, lastIndex, list)
        quickSort(firstIndex, x - 1, list)
        quickSort(x + 1, lastIndex, list)
    }
}

quickSort(0, lista.length - 1, lista)

console.log(lista)