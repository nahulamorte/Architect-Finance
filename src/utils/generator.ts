//This is a generator IBAN or CBU / CVU function helper.
export const codeGenerator = () => {
    let result = '';

    for (let i = 0; i < 22; i++ ){
        result += Math.floor(Math.random() * 10);
    }
    return result;
}

export const aliasGenerator = (name: string) => {
    const cleanName = name.trim().toLowerCase().replace(/\s+/g, '.');
    return `${cleanName}.architect`;
}

export const cardNumberGenerator = () => {
    let cardNumber = '';
    for (let i = 0; i < 16; i++ ){
        if(i > 0 && i % 4 === 0 ) {
            cardNumber += ' ';
        }
        cardNumber += Math.floor(Math.random() * 10);
    }
    return cardNumber;
}

export const cvvGenerator = () => {
    let cvv = '';
    for (let i = 0; i < 3; i++ ){
        cvv += Math.floor(Math.random() * 10);
    }
    return cvv;
}
