import './Account.css'
import {CreditCardPlus,  SendHorizonal} from 'lucide-react'

import {useBanking} from '../context/BankingContext.tsx';
import {useState} from "react";

import ActionButton from "../components/ActionButton/ActionButton.tsx";
import TransferModal from "../components/TransferModal/TransferModal.tsx";
import DepositModal from "../components/DepositModal/DepositModal.tsx";
import AccountSection from "../components/AccountSection/AccountSection.tsx";
import ActivitySection from "../components/ActivitySection/ActivitySection.tsx";



export default function Account() {
    const {balance, transactions, handleTransfer, handleDeposit} = useBanking();
    const [isTransferOpen, setIsTransferOpen] = useState<boolean>(false);
    const [isDepositOpen, setIsDepositOpen] = useState<boolean>(false);


    return (
        <>
            <header className="accounts-header">
                <div className="account-header-title">
                    <h1>Mis cuentas</h1>
                </div>
                <div className="header-content">
                    <p>Administrá tus saldos, datos bancarios y movimientos</p>

                    <div className="balance-actions">
                        <ActionButton icon={CreditCardPlus} label="Ingresar dinero" onClick={() => setIsDepositOpen(true)} />
                        <ActionButton icon={SendHorizonal} label="Transferir" variant="primary" onClick={() => setIsTransferOpen(true)}  />
                    </div>
                </div>

            </header>
            <div>
                <AccountSection/>
                <ActivitySection transactions={transactions}/>
            </div>
            <TransferModal
                isOpen={isTransferOpen}
                onClose={() => setIsTransferOpen(false)}
                currentBalance={balance}
                onTransferSuccess={handleTransfer}
            />
            <DepositModal
                isOpen={isDepositOpen}
                onClose={() => setIsDepositOpen(false)}
                onDepositSuccess={handleDeposit}
            />
        </>
    )
}