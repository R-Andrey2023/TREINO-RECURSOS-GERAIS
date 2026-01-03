const familia = [
    {nome: "Simone", idade: 28, salario: 12000},
    {nome: "Andrey", idade: 31, salario: 12000},
    {nome: "Mica", idade: 14, salario: 2500},
    {nome: "Tia Ane", idade: 33, salario: 8000},
    {nome: "Melissa", idade: 17, salario: 20000}
]

//array method foreach: realiza uma ação para cada elemento do array

let frase = familia.forEach((membro, ordem) => {
    console.log(`FRASE ${ordem + 1}: ${membro.nome} tem ${membro.idade} anos e recebe um salário de ${membro.salario} reais!`)
})

//array method map: cria um novo array a partir da callback function

const nomeCompleto = familia.map(membro => `${membro.nome} Rocha`)

console.log(nomeCompleto)

//array method flatMap: cria um novo array com algumas facilidades com relação à organização do array

const flattedArray = familia.flatMap(membro => [membro.salario, membro.idade])

console.log(flattedArray)

//array method filter: cria um novo  array com os elementos que passem no teste constante na callback function

const maioresDeIdade = familia.filter(membro => membro.idade >= 18)
const menoresDeIdade =  familia.filter(membro => membro.idade < 18)

console.log(maioresDeIdade)
console.log(menoresDeIdade)

//array method reduce: reduz o array em um único valor

const somaDaIdade = familia.reduce((total, valor) =>{
   return total + valor.idade
}, 0)

console.log(somaDaIdade)

//array method every: retorna um boleano a partir de um teste realizado na callback onde todos devem satisfazer para 
//retornar true

const isAllAdults = familia.every(member => member.idade >= 18)
const isAllGThanTen = familia.every(member => member.idade > 10)

console.log(isAllAdults)
console.log(isAllGThanTen)

//array method some: retorna um boleaano a partir de um teste na callbak onde pelo menos um elemento deve satisfazer
//o teste para retornar true

const thereIsSomeTeenage = familia.some(member => member.idade < 18 || member.idade > 12)

console.log(thereIsSomeTeenage)

//Array.from() method = cria um array a partir de um iterável ou objeto  que possua a propriedade length

const arrayQualquer = Array.from([1,2,3])
console.log(arrayQualquer)

//Array.keys(): retorna um array com as chaves de um objeto.

const familieKeys = familia.keys()
for(let x of familieKeys){
    console.log(x)
}

//Array.entries: o mesmo que o keys, mas retorna o par chave/valor

const familieEntries = familia.entries(familia)
console.log(familieEntries)

for(let x of familieEntries){
    console.log(x)
}

//array method with: insere novos elementos em arrays existentes, contudo, criando um novo array

const familiaComThales = familia.with(0, {nome: "Thales", idade: 4, salaraio: 0})
console.log(familiaComThales)


//spread operator: como o nome sugere, ele espalha os elementos de um array

const impares = [1,3,5,7,9]
const pares = [0,2,4,6,8]
const pi = 3.14

const naturais = [...impares, ...pares, pi]

console.log(naturais)