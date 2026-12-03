
// Aqui vemos que caundo hablamos de la variable "&& and" las dos variables "let" tienen que ser positivas, si una
// es negativa ya valio queso y el resultado sera siempre negativo

let isOffFullAge= true;
let hasEnoughMoney= true;
let mayBuyBeer= isOffFullAge &&  hasEnoughMoney; //true
console.log(mayBuyBeer);

//Aqui vemos que cuando hablamos de una variable "|| or" basta con que una variable sea positiva para que
//todo el resultado sea positivo

let hasMoney= true;
let canGetaLoan= false;
let MayBuyCar= hasMoney || canGetaLoan;
console.log(MayBuyCar);

let MyWifeSayDoNotListenToMe= true;
let IObeyAndDoNotListenToHer= true;
let IWillBeADeadMan= (MyWifeSayDoNotListenToMe && IObeyAndDoNotListenToHer);
console.log (IWillBeADeadMan);

let isGreater= 10<9;
console.log(isGreater);

let isEqual=10===11;
console.log(isEqual);

let isNotEqual=800 !==133;
console.log(isNotEqual); // Ojo que no es "isNotEqual quien manda, eso es solo texto, quien decide es "1=="

let isLess= 10<9;
console.log(isLess);

let isGreaterOrEqual=100<=90;
console.log(isGreaterOrEqual);

let isLessOrEqual= 5025<=223;
console.log(isLessOrEqual);

const BirtYear = 2007
const CurrentYear=2026
 
const MaxChildEge= 9
const MaxTeenAge=19

const AgeOfPerson = CurrentYear - BirtYear;
console.log("PersonAge" + AgeOfPerson);

let isChild= AgeOfPerson <= MaxChildEge && AgeOfPerson >= 0;
let TeenAge= AgeOfPerson <= MaxTeenAge && AgeOfPerson <MaxTeenAge;
let Adult= AgeOfPerson > MaxTeenAge;
console.log("is A Child:" + isChild );





