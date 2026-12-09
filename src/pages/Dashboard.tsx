import BalanceCard from '../components/BalanceCard/BalanceCard.tsx'
import AccountSection from "../components/AccountSection/AccountSection.tsx";
import ActivitySection from "../components/ActivitySection/ActivitySection.tsx";
import CardSection from "../components/CardsSection/CardSection.tsx";
import MonthlyFlow from "../components/MonthlyFlow/MonthlyFlow.tsx";
import TransferModal from "../components/TransferModal/TransferModal.tsx";
import DepositModal from "../components/DepositModal/DepositModal.tsx";
import {useBanking} from '../context/BankingContext.tsx';
import {useState} from "react";
import {useAuth} from "../context/AuthContext";

export default function Dashboard() {
    const [isTransferOpen, setIsTransferOpen] = useState<boolean>(false);
    const [isDepositOpen, setIsDepositOpen] = useState<boolean>(false);
    const {balance, transactions, handleTransfer, handleDeposit} = useBanking();
    const { user } = useAuth();

    return (
        <>
            <BalanceCard
                username={user?.name || 'Usuario'}
                amount={balance}
                onTransferClick={() => setIsTransferOpen(true)}
                onDepositClick={() => setIsDepositOpen(true)}
            />
            <div className="dashboard-grid">
                <div className="dashboard-left-col">
                    <AccountSection/>
                    <ActivitySection transactions={transactions}/>
                </div>
                <div className="dashboard-right-col">
                    <CardSection/>
                    <MonthlyFlow/>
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