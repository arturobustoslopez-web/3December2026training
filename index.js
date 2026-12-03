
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

let BirtYear = 2026

let CurrentYear=2026

let MaxChildAge= 9
let MaxTeenAge=19

let AgeOfPerson = CurrentYear - BirtYear;
console.log("PersonAge" + AgeOfPerson);

let isChild= AgeOfPerson <= MaxChildAge && AgeOfPerson >= 0;
let isTeenAge= AgeOfPerson > MaxChildAge && AgeOfPerson <= MaxTeenAge;
let isAdult= AgeOfPerson > MaxTeenAge && AgeOfPerson <= 106; //(Why didnt it accept "IsProbablyDead")????
let IsAnUnbornedPerson = AgeOfPerson <isChild && AgeOfPerson <isChild; //(Why says is true when the current day = then birthday day??
let IsProbablyDead= AgeOfPerson >= 106;

console.log("is A Child:" + isChild );
console.log("isTeenAge:"+isTeenAge)
console.log("isAdult:"+isAdult);  // Can I push via Internet or just on local Githube????
console.log("IsAnUnbornedPerson:"+IsAnUnbornedPerson);
console.log("IsProbablyDead:"+IsProbablyDead);




