






g global 
i case insensitive
m multiline
s dotall
u unicode
y sticky

caracteres especiales 
basicos
. cualquier caracter excepto salto de linea
/d digito (0-9)
/D no digito
/w caracter alfanumerico
/W caracter no alfanumerico
/s espacio en blanco
/S no espacio en blanco

anclas
^ inicio de la cadena 
$ fin de cadena 
/b limite de palabra 
/B no limite de palabra

cuantificadores
* 0 o mas veces 
+ 1 o mas veces 
? 0 o 1 vez (opcional)
{n} exactamente n veces
{n,} n o mas veces
{n,m} entre n y m veces

grupos y conjuntos 
[abc] cualquiera de a, b o c
[^abc] cualquier caracter excepto a, b, c
[a-z] rango de la a a la z
(abc) grupo de captura
(?:abc) grupo sin captura
| OR logico

metodos de javascript
metodo de string
test() verificar si hay coincidencia (retorna boolean)
const regex = /hola/i;
regex.test("Hola mundo"): //true


match() retorna array con coincidencias
"2025-11-04".match(/\d+/g) // ["2025", "11", "04"]

search() retorna indice de la primera coincidencia

"Hola mundo".search(/mundo/) //5

replace
split

metodos de RexExp
exec() busca coincidencia y retorna informacion detallada

const regex = /(\w+)@(\w+)/;
const resultado = regex.exec("email@dominio.com");

// resultaod[0]: coincidencia completa
resultado[1], resultado[2]: grupos capturado