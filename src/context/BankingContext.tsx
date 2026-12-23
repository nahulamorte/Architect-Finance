import {ArrowDownRight, ArrowUpRight, CreditCard} from "lucide-react";
import {useEffect, useState, createContext, useContext,} from "react";
import type {ReactNode} from "react";
import type {Transaction} from "../types/Transaction.ts";
import type {BankCard} from "../types/BankCard.ts";
import {aliasGenerator, codeGenerator, cvvGenerator, cardNumberGenerator} from '../utils/generator.ts';
import {useAuth} from "./AuthContext.tsx"

export interface BankingContextType {
    balance: number
    transactions: Transaction[]
    alias: string
    cbu: string
    iban: string
    statementAmount: number
    bankCards: BankCard[]
    handleTransfer: (transferAmount: number, recipient: string) => void
    handleDeposit: (amount: number) => void
    updateAlias: (newAlias: string) => void
    toggleFreezeCard: (cardId: string) => void
    handlePayStatement: () => { success: boolean; error?: string }
    updateCardLimit: (cardId: string, newLimit: number) => void
    updateCardPin: (cardId: string, newPin: string) => void
}


const createInitialCards = (): BankCard[] => [
    {
        id: 'card-debit',
        variant: 'virtual',
        badgeText: 'FÍSICA',
        cardType: 'DÉBITO INTERNACIONAL',
        fullNumber: cardNumberGenerator(),
        cvv: cvvGenerator(),
        expiry: '09/28',
        network: 'visa',
        isFrozen: false,
        limit: 5000,
    },
    {
        id: 'card-platinum',
        variant: 'metal',
        badgeText: 'PLATINUM',
        cardType: 'CRÉDITO PLATINUM',
        fullNumber: cardNumberGenerator(),
        cvv: cvvGenerator(),
        expiry: '11/27',
        network: 'mastercard',
        isFrozen: false,
        limit: 15000,
    },
];

const BankingContext = createContext<BankingContextType | undefined>(undefined)

export function BankingProvider({children}: { children: ReactNode }) {
    const {user} = useAuth();
    const [balance, setBalance] = useState<number>(() => {
        const balanceSaved = localStorage.getItem('balance');
        const num = Number(balanceSaved);
        return balanceSaved !== null && !isNaN(num) ? num : 0;
    });
    const [transactions, setTransactions] = useState<Transaction[]>(() => {
        const saved = localStorage.getItem('transactions');
        if (saved !== null) {
            try {
                const parsed = JSON.parse(saved);
                return Array.isArray(parsed) ? parsed : [];
            } catch (error) {
                return [];
            }
        }
        return [];
    });

    const [statementAmount, setStatementAmount] = useState<number>(() => {
        const amountSaved = localStorage.getItem('statementAmount');
        const num = Number(amountSaved);
        return amountSaved !== null && !isNaN(num) ? num : 2550;
    });
    useEffect(() => {
        localStorage.setItem('statementAmount', statementAmount.toString());
    }, [statementAmount]);

    const handlePayStatement = () => {
        if (statementAmount <= 0) {
            return {success: false, error: 'No hay resumen para pagar, la cuenta esta al día.'};
        } else {
            if (balance >= statementAmount) {
                setBalance((prevBalance) => prevBalance - statementAmount);
                const newTransaction: Transaction = {
                    id: 'tx- ' + Date.now(),
                    type: 'tarjeta',
                    iconActivity: CreditCard,
                    label: `Pago resumen de cuenta`,
                    hour: new Date().toLocaleTimeString('es-AR', {hour: '2-digit', minute: '2-digit'}),
                    date: 'Hoy',
                    value: statementAmount.toLocaleString('es-AR', {minimumSignificantDigits: 2}),
                    status: 'completado',
                    currency: 'ARS'
                }
                setTransactions((prev) => [newTransaction, ...prev]);
            } else {
                return {
                    success: false, error: "Fondos insuficientes para efectuar el pago."
                };
            }
            setStatementAmount(0);
            return {success: true}
        }
    }

    const [bankCards, setBankCards] = useState<BankCard[]>(() => {
        const saved = localStorage.getItem('cards');
        if (saved !== null) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed;
                }
            } catch (error) {
                return createInitialCards();
            }
        }
        return createInitialCards();
    });

    useEffect(() => {
        localStorage.setItem('cards', JSON.stringify(bankCards));
    }, [bankCards]);


    const [cbu] = useState<string>(() => {
        const cbuSaved = localStorage.getItem('cbu');
        return cbuSaved ? cbuSaved : codeGenerator();
    });

    useEffect(() => {
        localStorage.setItem('cbu', cbu.toString());
    }, [cbu]);

    const [iban] = useState<string>(() => {
        const ibanSaved = localStorage.getItem('iban');
        return ibanSaved ? ibanSaved : codeGenerator();
    });
    useEffect(() => {
        localStorage.setItem('iban', iban.toString());
    }, [iban]);


    const [alias, setAlias] = useState<string>(() => {
        const aliasSaved = localStorage.getItem('alias');
        if (aliasSaved) return aliasSaved;
        return user?.name ? aliasGenerator(user.name) : 'usuario.architect';
    });
    useEffect(() => {
        localStorage.setItem('alias', alias.toString());
    }, [alias]);

    useEffect(() => {
        localStorage.setItem('balance', balance.toString());
    }, [balance]);

    useEffect(() => {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }, [transactions]);

    const handleTransfer = (transferAmount: number, recipient: string) => {
        setBalance((prevBalance) => prevBalance - transferAmount);

        const newTransaction: Transaction = {
            id: 'tx- ' + Date.now(),
            type: 'transferencia',
            iconActivity: ArrowDownRight,
            label: `Transferencia enviada a ${recipient}`,
            hour: new Date().toLocaleTimeString('es-AR', {hour: '2-digit', minute: '2-digit'}),
            date: 'Hoy',
            value: transferAmount.toLocaleString('es-AR', {minimumSignificantDigits: 2}),
            status: 'completado',
            currency: 'ARS'
        }

        setTransactions((prev) => [newTransaction, ...prev]);
        console.log('Transferencia enviada a ' + recipient);
    }

    const handleDeposit = (amountToDeposit: number) => {
        setBalance((prevAmount) => prevAmount + amountToDeposit);

        const newTransaction: Transaction = {
            id: 'tx- ' + Date.now(),
            type: 'deposito',
            iconActivity: ArrowUpRight,
            label: `Deposito a cuenta`,
            hour: new Date().toLocaleTimeString('es-AR', {hour: '2-digit', minute: '2-digit'}),
            date: 'Hoy',
            value: amountToDeposit.toLocaleString('es-AR', {minimumSignificantDigits: 2}),
            status: 'completado',
            currency: 'ARS'
        }

        setTransactions((prev) => [newTransaction, ...prev]);
    }

    const updateAlias = (newAlias: string) => {
        setAlias(newAlias);
    }

    const toggleFreezeCard = (cardId: string) => {
        setBankCards((prev) =>
            prev.map((card) =>
                card.id === cardId ? {...card, isFrozen: !card.isFrozen} : card
            )
        );
    }

    const updateCardLimit = (cardId: string, newLimit: number) => {
        setBankCards((prev) =>
            prev.map((card) =>
                card.id === cardId ? {...card, limit: newLimit} : card
            )
        );
    }


    const updateCardPin = (cardId: string, newPin: string) => {
        setBankCards((prev) =>
            prev.map((card) =>
                card.id === cardId ? {...card, pin: newPin} : card
            )
        );
    }


    const contextValue: BankingContextType = {
        balance,
        transactions,
        alias,
        cbu,
        iban,
        statementAmount,
        bankCards,
        handleTransfer,
        handleDeposit,
        updateAlias,
        toggleFreezeCard,
        handlePayStatement,
        updateCardLimit,
        updateCardPin
    };

    return (
        <BankingContext.Provider value={contextValue}>
            {children}
        </BankingContext.Provider>
    );
}

export function useBanking() {
    const context = useContext(BankingContext);
    if (!context) {
        throw new Error('UseBanking debe usarse dentro de un Banking Provider');
    }
    return context;
}
