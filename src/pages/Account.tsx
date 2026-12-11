import './Account.css'
import {CreditCardPlus, SendHorizonal} from 'lucide-react'

import {useBanking} from '../context/BankingContext.tsx';
import {useRef, useState} from "react";

import ActionButton from "../components/ActionButton/ActionButton.tsx";
import TransferModal from "../components/TransferModal/TransferModal.tsx";
import DepositModal from "../components/DepositModal/DepositModal.tsx";
import ActivitySection from "../components/ActivitySection/ActivitySection.tsx";
import AccountDetailCard from "../components/AccountDetailCard/AccountDetailCard.tsx";


/*
  US-03: Sección de Últimos Movimientos (Ancho Completo) con Tabs de Filtro

  │ Como usuario autenticado,
  │ quiero ver debajo de mis cuentas el historial de movimientos ocupando todo el ancho y poder filtrarlo por tipo,
  │ para revisar rápidamente depósitos, transferencias o todos los movimientos juntos.

  Criterios de Aceptación:

  [ ] Ocupa el 100% del ancho debajo de las tarjetas de cuentas (sin el bloque de Resumen de Liquidez).
  [ ] Incluye 3 tabs interactivos en el encabezado de la tarjeta: Todas | Depósitos | Transferencias (con estilo visual claro para el tab
  activo).
  [ ] Filtra transactions de useBanking() con .filter() según el tab seleccionado ('all', 'deposito', 'transferencia').
  [ ] Reutiliza ActivityCard (o ActivitySection) para listar los movimientos y muestra un estado vacío amigable si no hay resultados para ese
  filtro.
  [ ] Es el destino del scroll suave cuando se hace clic en Ver movimientos (US-02).
  ──────
  Definition of Done (para el Code Review)

  • npx tsc -p tsconfig.app.json --noEmit pasa con 0 errores.
  • Usa Design Tokens de src/index.css (compatible Light & Dark mode).
  • Sin botones de adorno ni código muerto.
*/

export default function Account() {
    const {balance, transactions, alias, cbu, iban, handleTransfer, handleDeposit} = useBanking();
    const [isTransferOpen, setIsTransferOpen] = useState<boolean>(false);
    const [isDepositOpen, setIsDepositOpen] = useState<boolean>(false);
    const movementsRef = useRef<HTMLDivElement>(null);

    const scrollToMovements = () => {
        movementsRef.current?.scrollIntoView({behavior: 'smooth'});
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
                        <ActionButton icon={CreditCardPlus} label="Ingresar dinero"
                                      onClick={() => setIsDepositOpen(true)}/>
                        <ActionButton icon={SendHorizonal} label="Transferir" variant="primary"
                                      onClick={() => setIsTransferOpen(true)}/>
                    </div>
                </div>

            </header>
            <div className="account-content">
                <div className="accounts-cards-grid">
                    <AccountDetailCard
                        title={'Cuenta corriente Internacional'}
                        description={'Fondos operativos inmediatos'}
                        amount={balance}
                        alias={alias}
                        code={'IBAN'}
                        numberCode={iban}
                        currency={'USD'}
                        onViewMovements={scrollToMovements}/>
                    <AccountDetailCard
                        title={'Caja de ahorro rendimiento'}
                        description={'TNA Estimada de 4.2% Anual'}
                        amount={balance}
                        alias={alias}
                        code={'CBU'}
                        numberCode={cbu}
                        currency={'ARS'}
                        onViewMovements={scrollToMovements}
                    />

                </div>
                <div ref={movementsRef}>
                    <ActivitySection transactions={transactions} />
                </div>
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