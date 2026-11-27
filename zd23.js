function stringBalance(str)
 {
    let flag = 0;
    let arrSymbols = str.split('');
        for (let key of arrSymbols)
    {
        if (key == '(') flag++;
        if (key == ')') flag--;
        if (flag < 0) return 'Строка не сбалансирована';
    }
    if (flag == 0) return 'Строка сбалансирована';
    else return 'Строка не сбалансирована';
}
let user_str = '(2 + 5)';
let user_str2 = '(4 + 8';
let user_str3 = ')3 + 7(';
let user_str4 = '(6 + 9)';

console.log(stringBalance(user_str));
console.log(stringBalance(user_str2));
console.log(stringBalance(user_str3));
console.log(stringBalance(user_str4));