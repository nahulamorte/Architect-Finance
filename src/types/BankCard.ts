export  interface BankCard {
    id: string,
    variant: ('virtual' | 'metal'),
    badgeText: string,
    cardType: string,
    fullNumber: string,
    cvv: string,
    expiry: string,
    network: ('visa' | 'mastercard'),
    isFrozen: boolean,
    limit: number
    pin?: string
}