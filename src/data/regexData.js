export const learnTopics = [
  {
    id: 'metacharacters',
    title: 'Metacaracteres',
    icon: '🔍',
    description: 'Caracteres especiales con significado en regex',
    content: `Los metacaracteres son caracteres especiales que tienen un significado especial en las expresiones regulares.

Metacaracteres basicos:

. - Coincide con cualquier caracter excepto newline
^ - Inicio de cadena
$ - Fin de cadena
\\d - Cualquier digito (0-9)
\\w - Caracter de palabra (a-z, A-Z, 0-9, _)
\\s - Espacio en blanco
\\b - Limite de palabra

Ejemplos:
/./       -> "a", "x", "#"
/\\d/      -> "1", "5", "9"
/\\w/      -> "a", "Z", "0"`,
    examples: [
      { pattern: '.', test: 'abc', matches: ['a', 'b', 'c'] },
      { pattern: '\\d', test: 'a1b2c3', matches: ['1', '2', '3'] },
      { pattern: '^a', test: 'abc', matches: ['a'] },
      { pattern: 'c$', test: 'abc', matches: ['c'] },
    ]
  },
  {
    id: 'quantifiers',
    title: 'Cuantificadores',
    icon: '🔢',
    description: 'Especifican cuantas veces debe coincidir un patron',
    content: `Los cuantificadores indican el numero de repeticiones de un patron.

Cuantificadores:
* - Cero o mas
+ - Uno o mas
? - Cero o uno
{n} - Exactamente n veces
{n,} - n o mas veces
{n,m} - Entre n y m veces

Ejemplos:
/a*/      -> "", "a", "aaa"
/a+/      -> "a", "aa", "aaa" (nunca vacio)
/a?/      -> "", "a"
/a{3}/    -> "aaa"
/a{2,4}/  -> "aa", "aaa", "aaaa"`,
    examples: [
      { pattern: 'a*', test: 'aaab', matches: ['aaa'] },
      { pattern: 'a+', test: 'aaab', matches: ['aaa'] },
      { pattern: 'a?', test: 'aab', matches: ['a', 'a', ''] },
      { pattern: 'a{2}', test: 'aaab', matches: ['aa'] },
    ]
  },
  {
    id: 'character-classes',
    title: 'Clases de Caracteres',
    icon: '📦',
    description: 'Conjuntos de caracteres entre corchetes',
    content: `Las clases de caracteres permiten definir un conjunto de caracteres posibles.

Sintaxis:
[abc]      -> a, b, o c
[^abc]     -> cualquier cosa EXCEPTO a, b, c
[a-z]      -> cualquier letra minuscula
[A-Z]      -> cualquier letra mayuscula
[0-9]      -> cualquier digito

Ejemplos:
/[aeiou]/   -> vocales
/[^0-9]/    -> no digitos
/[a-z]+/    -> una o mas letras mins`,
    examples: [
      { pattern: '[aeiou]', test: 'hello', matches: ['e', 'o'] },
      { pattern: '[^0-9]', test: 'a1b2', matches: ['a', 'b'] },
      { pattern: '[a-z]+', test: 'Hello123', matches: ['ello'] },
    ]
  },
  {
    id: 'groups',
    title: 'Grupos y Captura',
    icon: '🟦',
    description: 'Agrupar patrones y extraer submatchs',
    content: `Los grupos permiten agrupar patrones y capturar substrings.

Tipos de grupos:
(abc)      -> Grupo de captura
(?:abc)    -> Grupo sin captura
(?<nom>abc)-> Grupo nombrado
\\1, \\2    -> Referencia a grupos

Ejemplos:
/(\\d+)-(\\d+)/  -> captura dia y mes
/(?:http|https)/ -> sin captura
/(?<year>\\d{4})/ -> grupo nombrado "year"
/(\\w+)\\s\\1/    -> palabras repetidas`,
    examples: [
      { pattern: '(\\d+)', test: 'abc123', matches: ['123'] },
      { pattern: '(?:http|https)', test: 'https://', matches: ['http', 'https'] },
      { pattern: '(\\w+)\\s\\1', test: 'foo foo', matches: ['foo foo'] },
    ]
  },
  {
    id: 'anchors',
    title: 'Anclas',
    icon: '⚓',
    description: 'Posiciones especificas en el texto',
    content: `Las anclas definen posiciones especificas en el texto, no caracteres.

Anclas disponibles:
^ - Inicio de cadena/linea
$ - Fin de cadena/linea
\\b - Limite de palabra
\\B - No limite de palabra
(?=abc) - Lookahead positivo
(?!abc) - Lookahead negativo
(?<=abc) - Lookbehind positivo
(?<!abc) - Lookbehind negativo

Ejemplos:
/^\\w+/         -> primera palabra
/\\w+$/         -> ultima palabra
/\\bword\\b/     -> palabra exacta "word"`,
    examples: [
      { pattern: '^\\w+', test: 'hello world', matches: ['hello'] },
      { pattern: '\\w+$', test: 'hello world', matches: ['world'] },
      { pattern: '\\bword\\b', test: 'word another word', matches: ['word', 'word'] },
    ]
  },
  {
    id: 'flags',
    title: 'Banderas',
    icon: '🚩',
    description: 'Modificadores del comportamiento de regex',
    content: `Las banderas modifican como se interpreta la expresion regular.

Banderas comunes:
g - Global - encontrar todas las coincidencias
i - Insensible - ignore mayusculas/minusculas
m - Multilinea - ^ y $ coinciden con lineas
s - Dotall - . coincide con newlines
u - Unicode - soporte completo de Unicode

Ejemplos:
/abc/g     -> encontrar TODAS las "abc"
/abc/i     -> "ABC", "abc", "AbC"
/^a/m      -> inicio de cada linea
/./s       -> cualquier cosa incluyendo newlines`,
    examples: [
      { pattern: 'abc/g', test: 'abc abc abc', matches: ['abc', 'abc', 'abc'] },
      { pattern: 'abc/i', test: 'ABC abc AbC', matches: ['ABC', 'abc', 'AbC'] },
      { pattern: '^\\w+/m', test: 'hello\\nworld', matches: ['hello', 'world'] },
    ]
  },
]

export const quizQuestions = [
  {
    id: 1,
    question: 'Que regex coincide con exactamente 3 digitos?',
    options: ['\\d{3}', '\\d+', '\\d*', '\\d{1,3}'],
    correct: 0,
    explanation: '\\d{3} coincide exactamente con 3 digitos.',
    difficulty: 1,
  },
  {
    id: 2,
    question: 'Que significa el metacaracter "^" en regex?',
    options: ['Fin de cadena', 'Inicio de cadena', 'Cualquier caracter', 'Cero o mas'],
    correct: 1,
    explanation: '^ indica el inicio de la cadena.',
    difficulty: 1,
  },
  {
    id: 3,
    question: 'Cual regex valida un email basico?',
    options: ['.+@.+', '\\w+@\\w+\\.\\w+', '[\\w.]+@[\\w.]+\\.\\w+', 'Todas'],
    correct: 2,
    explanation: '[\\w.]+@[\\w.]+\\.\\w+ es una validacion basica de email.',
    difficulty: 2,
  },
  {
    id: 4,
    question: 'Que hace el cuantificador "+"?',
    options: ['Cero o mas', 'Uno o mas', 'Opcional', 'Exactamente uno'],
    correct: 1,
    explanation: '+ significa uno o mas caracteres.',
    difficulty: 1,
  },
  {
    id: 5,
    question: 'Como harias match de una palabra completa "regex"?',
    options: ['regex', '\\bregex\\b', '^regex$', '/regex/'],
    correct: 1,
    explanation: '\\b es el limite de palabra.',
    difficulty: 2,
  },
  {
    id: 6,
    question: 'Que regex coincide con numeros de telefono (123-456-7890)?',
    options: ['\\d{3}-\\d{3}-\\d{4}', '\\d+-\\d+-\\d+', '[0-9-]+', '\\d{3}.\\d{3}.\\d{4}'],
    correct: 0,
    explanation: '\\d{n} coincide con n digitos especificos.',
    difficulty: 2,
  },
  {
    id: 7,
    question: 'Que significa (?:pattern)?',
    options: ['Grupo de captura', 'Grupo sin captura', 'Lookahead', 'Clase negada'],
    correct: 1,
    explanation: '(?:...) agrupa sin capturar.',
    difficulty: 3,
  },
  {
    id: 8,
    question: 'Que regex coincide con "color" o "colour"?',
    options: ['colou?r', 'colo+r', 'colou*r', 'colou{0,1}r'],
    correct: 0,
    explanation: '? hace el "u" opcional.',
    difficulty: 2,
  },
  {
    id: 9,
    question: 'Cual es la diferencia entre * y +?',
    options: ['* es optional', '+ es uno o mas, * es cero o mas', 'Son iguales', '+ es mas rapido'],
    correct: 1,
    explanation: '+ requiere al menos uno, * puede ser cero.',
    difficulty: 1,
  },
  {
    id: 10,
    question: 'Que hace la bandera "i"?',
    options: ['Ignora mayusculas/minusculas', 'Global search', 'Multilinea', 'Dotall'],
    correct: 0,
    explanation: 'La bandera i hace la busqueda insensible.',
    difficulty: 1,
  },
  {
    id: 11,
    question: 'Como matcherias solo las vocales en una palabra?',
    options: ['[aeiou]', '{aeiou}', '<aeiou>', '(aeiou)'],
    correct: 0,
    explanation: '[] define una clase de caracteres.',
    difficulty: 1,
  },
  {
    id: 12,
    question: 'Que regex encuentra texto entre comillas?',
    options: ['".*"', '".+"', "'.+'", 'Todas'],
    correct: 3,
    explanation: 'Todas las opciones funcionan.',
    difficulty: 2,
  },
  {
    id: 13,
    question: 'Que hace lookahead positivo (?=)?',
    options: ['Afirma lo que sigue', 'Niega lo que sigue', 'Captura lo que sigue', 'Ignora lo que sigue'],
    correct: 0,
    explanation: '(?=...) verifica sin consumir.',
    difficulty: 3,
  },
  {
    id: 14,
    question: 'Cual regex busca palabras de 4 letras?',
    options: ['\\b\\w{4}\\b', '\\b\\w{4,}\\b', '\\w{4}', '[a-z]{4}'],
    correct: 0,
    explanation: '\\b\\w{4}\\b encuentra palabras de exactamente 4 letras.',
    difficulty: 3,
  },
  {
    id: 15,
    question: 'Que significa \\D?',
    options: ['Digito', 'No digito', 'Letra', 'Espacio'],
    correct: 1,
    explanation: '\\D es lo contrario de \\d.',
    difficulty: 1,
  },
  {
    id: 16,
    question: 'Como harias match de un ano entre 1900-2099?',
    options: ['19\\d{2}|20\\d{2}', '1[89]\\d{2}|20[0-9]\\d', 'Ambas', '\\d{4}'],
    correct: 2,
    explanation: 'Ambas opciones funcionan para anos 1900-2099.',
    difficulty: 3,
  },
  {
    id: 17,
    question: 'Que hace el patron (\\w+)\\1?',
    options: ['Busca duplicados', 'Captura una palabra', 'Invierte texto', 'Nada'],
    correct: 0,
    explanation: '\\1 referencia el grupo, buscando repeticion.',
    difficulty: 3,
  },
  {
    id: 18,
    question: 'Cual es el regex mas simple para verificar si una cadena tiene al menos un numero?',
    options: ['\\d', '\\d+', '\\d*', '[0-9]'],
    correct: 1,
    explanation: '\\d+ requiere al menos un digito.',
    difficulty: 1,
  },
  {
    id: 19,
    question: 'Que significa [^a-z]?',
    options: ['Solo minusculas', 'Todo excepto minusculas', 'Solo mayusculas', 'abc repetido'],
    correct: 1,
    explanation: '^ dentro de [] niega la clase.',
    difficulty: 2,
  },
  {
    id: 20,
    question: 'Como harias match de URLs http/https?',
    options: ['https?://\\S+', 'http.*', 'www\\..+', '/.+/'],
    correct: 0,
    explanation: 's? hace la "s" opcional.',
    difficulty: 2,
  },
]

export const regexFacts = [
  'El termino "regex" viene de "regular expression" (expresion regular).',
  'Las regex fueron inventadas por Stephen Kleene en los anos 1950.',
  'Perl fue el primer lenguaje en incluir regex nativas en 1987.',
  'El motor de regex de JavaScript es basado en el de Perl.',
  'Las regex pueden ser usadas para injection SQL - nunca uses regex para sanitizar input.',
  'En algunos lenguajes, las regex estan compiladas como automatas finitos.',
  'El formato de fecha mas comunes en regex: \\d{4}-\\d{2}-\\d{2}',
  'grep originalmente significaba "Global Regular Expression Print".',
  'Las regex son usadas en editores como VS Code para buscar y reemplazar.',
  'El modo "lazy" (*) hace match del minimo posible, no del maximo.',
]

export const levels = [
  { name: 'Novato', minXP: 0, color: '#6b7280', icon: '🌱' },
  { name: 'Aprendiz', minXP: 100, color: '#22c55e', icon: '🌿' },
  { name: 'Intermedio', minXP: 300, color: '#3b82f6', icon: '🌳' },
  { name: 'Avanzado', minXP: 600, color: '#a855f7', icon: '🚀' },
  { name: 'Experto', minXP: 1000, color: '#f59e0b', icon: '⭐' },
  { name: 'Regex Master', minXP: 2000, color: '#ef4444', icon: '👑' },
]

export const fixRegexChallenges = [
  {
    id: 1,
    description: 'El regex deberia validar un correo electronico pero no funciona',
    broken: 'abc@',
    solution: '.+@.+',
    hint: 'Falta el dominio y el punto',
  },
  {
    id: 2,
    description: 'Este regex deberia buscar numeros de telefono con formato (123) 456-7890',
    broken: '\\d{3}) \\d{3}-\\d{4}',
    solution: '\\(\\d{3}\\) \\d{3}-\\d{4}',
    hint: 'Falta escapar el paréntesis de apertura',
  },
  {
    id: 3,
    description: 'El regex deberia encontrar palabras que terminan en "ing"',
    broken: '\\bin',
    solution: '\\b\\w+ing\\b',
    hint: 'Falta el cuantificador y el limite',
  },
  {
    id: 4,
    description: 'Deberia validar que la contrasena tenga al menos 8 caracteres',
    broken: '.{8,}',
    solution: '^.{8,}$',
    hint: 'Faltan los anclajes',
  },
  {
    id: 5,
    description: 'El regex deberia hacer match de fechas en formato YYYY-MM-DD',
    broken: '\\d{4}-\\d{2}-\\d{2}',
    solution: '^\\d{4}-\\d{2}-\\d{2}$',
    hint: 'Usa anclajes para coincidencia exacta',
  },
]

export const patternBuilderComponents = [
  { id: 'literal', label: 'Literal', pattern: 'abc', category: 'basic' },
  { id: 'any', label: 'Cualquier caracter', pattern: '.', category: 'basic' },
  { id: 'digit', label: 'Digito', pattern: '\\d', category: 'metachar' },
  { id: 'word', label: 'Palabra', pattern: '\\w', category: 'metachar' },
  { id: 'space', label: 'Espacio', pattern: '\\s', category: 'metachar' },
  { id: 'start', label: 'Inicio', pattern: '^', category: 'anchor' },
  { id: 'end', label: 'Fin', pattern: '$', category: 'anchor' },
  { id: 'oneOrMore', label: 'Uno o mas', pattern: '+', category: 'quantifier' },
  { id: 'zeroOrMore', label: 'Cero o mas', pattern: '*', category: 'quantifier' },
  { id: 'optional', label: 'Opcional', pattern: '?', category: 'quantifier' },
  { id: 'range', label: 'Rango {n,m}', pattern: '{1,3}', category: 'quantifier' },
  { id: 'class', label: 'Clase [a-z]', pattern: '[a-z]', category: 'class' },
  { id: 'negClass', label: 'Negado [^a-z]', pattern: '[^a-z]', category: 'class' },
  { id: 'group', label: 'Grupo ()', pattern: '()', category: 'group' },
  { id: 'or', label: 'O (|)', pattern: '|', category: 'basic' },
]

export const testStrings = [
  'hello world',
  'test123',
  'email@example.com',
  '(123) 456-7890',
  '2024-01-15',
  'The quick brown fox',
  'password123',
  'https://regex.app',
  'Hello World!',
  'abc123def456',
]