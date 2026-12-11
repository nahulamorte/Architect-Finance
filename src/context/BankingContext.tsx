import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {useEffect, useState, createContext, useContext, } from "react";
import type {ReactNode} from "react";
import type {Transaction} from "../types/Transaction.ts";

export interface BankingContextType{
    balance: number
    transactions: Transaction[]
    alias: string
    handleTransfer: (transferAmount:  number, recipient: string) => void
    handleDeposit: (amount: number) => void
    updateAlias: (newAlias: string) => void
}

const BankingContext = createContext<BankingContextType | undefined>(undefined)

export function BankingProvider({ children }: { children: ReactNode }) {

    const [balance, setBalance] = useState<number>(() => {
        const balanceSaved = localStorage.getItem('balance');
        const num = Number(balanceSaved);
        return balanceSaved !== null && !isNaN(num) ? num : 0;
    });
    const [transactions, setTransactions] = useState<Transaction[]>(()=>{
        const saved = localStorage.getItem('transactions');
        if (saved !== null){
            try {
                const parsed = JSON.parse(saved);
                return Array.isArray(parsed) ? parsed : [];
            } catch (error) {
                return [];
            }
        }
        return [];
    });
    const [alias, setAlias] = useState<string>('');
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
            hour: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
            date: 'Hoy',
            value: transferAmount.toLocaleString('es-AR', {minimumSignificantDigits: 2}),
            status:  'completado',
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
            hour: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
            date: 'Hoy',
            value: amountToDeposit.toLocaleString('es-AR', {minimumSignificantDigits: 2}),
            status:  'completado',
            currency: 'ARS'
        }

        setTransactions((prev) => [newTransaction, ...prev]);
    }

    const updateAlias = (newAlias: string) =>{
        setAlias(newAlias);
    }

    const contextValue: BankingContextType = {
        balance,
        transactions,
        alias,
        handleTransfer,
        handleDeposit,
        updateAlias
    };

    return (
        <BankingContext.Provider value={contextValue}>
            {children}
        </BankingContext.Provider>
    );
}

export function useBanking() {
    const context = useContext(BankingContext);
    if (!context) {throw new Error('UseBanking debe usarse dentro de un Banking Provider');}
    return context;
}
