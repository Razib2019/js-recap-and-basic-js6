function sum(num1 = 0, num2 = 0){
    const total = num1 + num2;
    console.log(total);
}

sum(2);
sum(3,5);

function multiply(num1 = 1, num2 = 1){
    const result = num1 * num2;
    console.log(result);
}

multiply (3);
multiply(5,2);


function fullName(first, last= ''){
    const name = first + ' ' + last;
    console.log(name);
}
fullName('Kamruzzaman', 'Salim');

/*
 * Some thumb rule of default value may be useful
 * add, substruct --> 0
 *
 * multiply --> 1
 * 
 * string --> ' '
 * 
 * array = []
 * 
 * object = {}
 */