const prompt = require('prompt-sync')();
let a = prompt+('a?', '');
switch (a){
    case 0:
        alert(0);
        break;

case 1:
    alert(1);
    break;

    case 2:
    case 3:
        alert(1,2);
        break;
        default:
    console.log('Невідоме значення');

}