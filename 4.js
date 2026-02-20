function sumOfDigitProducts(n1, n2) {
    let sum = 0;

   
    let s1 = n1.toString();
    let s2 = n2.toString();

    
    let maxLength = Math.max(s1.length, s2.length);

    s1 = s1.padStart(maxLength, '0');
    s2 = s2.padStart(maxLength, '0');

    for (let i = 0; i < maxLength; i++) {
        let digit1 = parseInt(s1[i]);
        let digit2 = parseInt(s2[i]);

        sum += digit1 * digit2;
    }

    return sum;
}
console.log(sumOfDigitProducts(22, 33));
