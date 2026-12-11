import './Account.css'
import {CreditCardPlus,  SendHorizonal} from 'lucide-react'

import {useBanking} from '../context/BankingContext.tsx';
import {useRef, useState} from "react";

import ActionButton from "../components/ActionButton/ActionButton.tsx";
import TransferModal from "../components/TransferModal/TransferModal.tsx";
import DepositModal from "../components/DepositModal/DepositModal.tsx";
import ActivitySection from "../components/ActivitySection/ActivitySection.tsx";
import AccountDetailCard from "../components/AccountDetailCard/AccountDetailCard.tsx";


/*US-02: Visualización de Cuentas Asociadas y Saldo Sincronizado

  │ Como usuario autenticado,
  │ quiero ver el detalle de mis cuentas activas con sus identificadores copiables y mi saldo real en ARS reflejado en la cuenta principal,
  │ para consultar y compartir mi CVU/IBAN desde la sección de Cuentas.

  Criterios de Aceptación:

  [ ] Reutiliza el componente AccountSection dentro de /accounts (sin duplicar la lógica de AccountCard).
  [ ] La acción de copiar IBAN/CVU al portapapeles funciona normalmente.
  [ ] Sincronización real: En src/components/AccountSection/AccountSection.tsx, la tarjeta "Caja de Ahorro Rendimiento (ARS)" deja de mostrar
  el texto fijo "$1.600.100,00" y pasa a mostrar el balance real de useBanking() formateado con formatCurrency (manteniéndose sincronizada
  tanto en / como en /accounts).                                                                                                               */


export default function Account() {
    const {balance, transactions, handleTransfer, handleDeposit} = useBanking();
    const [isTransferOpen, setIsTransferOpen] = useState<boolean>(false);
    const [isDepositOpen, setIsDepositOpen] = useState<boolean>(false);
    const movementsRef = useRef<HTMLDivElement>(null);

    const scrollToMovements = () => {
        movementsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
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
            <div className="account-content">
                <div className="accounts-cards-grid">
                    <AccountDetailCard onViewMovements={scrollToMovements}/>
                    <AccountDetailCard onViewMovements={scrollToMovements}/>

                </div>
                <ActivitySection transactions={transactions} ref={movementsRef}/>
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