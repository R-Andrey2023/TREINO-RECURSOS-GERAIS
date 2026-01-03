let familia = [
	'Simone', 
	'tia Ane', 
	'Mica',
	'Andrey'
]

let Nunes = ['Dadal', 'Tia Vane']
let oMaisBonito = familia.unshift('Sapuca', 'Melissa')
let familiaMaior = familia.concat(Nunes)
familiaMaior.splice(3,0,'Tio preto', 'pamela Lomas')

let whereIsIt = familiaMaior.indexOf('pamela Lomas')

let teste = familiaMaior.find(item => item[3] === "o")

let alpha = familiaMaior.sort()
let reversed = alpha.reverse()


const numeros = [10,20,54,78,41,100,9,250,500,23]
const numerosOrganizados = numeros.sort((a,b) => b - a)

const pessoas = [
	{nome: "Simone", idade: 28},
	{nome: "Andrey", idade: 31},
	{nome: "Tia Ane", idade: 33},
	{nome: "Mica", idade: 14}
]

//organizado pela idade crescente

console.log(pessoas.sort((a,b)=> a.idade - b.idade))

//organizado pelo none alfabeticamente

console.log(pessoas.sort((a,b) => {
	let x = a.nome.toLowerCase()
	let y = b.nome.toLowerCase()
	return (x < y) ? -1 : (x > y) ? 1 : 0
}))
