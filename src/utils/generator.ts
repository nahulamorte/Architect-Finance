//This is a generator IBAN or CBU / CVU function helper.
export const generator = () => {
    let result = '';

    for (let i = 0; i < 22; i++ ){
        result += Math.floor(Math.random() * 10);
    }
    return result;
}