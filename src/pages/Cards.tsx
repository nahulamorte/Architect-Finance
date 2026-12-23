import './Cards.css'
import { Plus, Banknote  } from 'lucide-react'
import ActionButton from "../components/ActionButton/ActionButton.tsx";
import ActiveCardsSection from "../components/ActiveCardsSection/ActiveCardsSection.tsx";
import CardSummarySection from "../components/CardSummarySection/CardSummarySection.tsx";
import {useBanking} from "../context/BankingContext.tsx";
import {useState} from "react";


export default function Cards(){
    const [payFeedback, setPayFeedback] = useState<{type: 'error' | 'success'; text: string } | null>(null);
    const { bankCards, statementAmount, handlePayStatement } = useBanking();
    const [selectedCardId, setSelectedCardId] = useState<string>(bankCards[0]?.id || '');

    const onPayClick = () => {
        const result = handlePayStatement()
        if (!result.success) {
            setPayFeedback({ type: 'error', text: result.error || 'Error al pagar' })
        } else {
            setPayFeedback({type: 'success',  text:'¡Resumen pagado con éxito!'});
        }
    }
    return(
        <>
            <header className="card-page-header">
                <div className="card-header-presentation">
                    <h1>Mis Tarjetas</h1>
                    <p className="card-header-description">Administra tus tarjetas fisicas y virtuales, limites y consumos</p>
                </div>
                <div className="card-header-btns">
                    <ActionButton icon={Plus} label={"Solicitar nueva tarjeta"} />
                    <button className="pay-btn" type="button" onClick={onPayClick} disabled={statementAmount <= 0}>
                        <Banknote size={15}/>
                        <span>{statementAmount <= 0 ? 'Resumen al día' : 'Pagar resumen'}</span>
                    </button>
                </div>
            </header>
            {payFeedback && (
                <div className={`pay-feedback ${payFeedback.type}`} role="status">
                    <span>{payFeedback.text}</span>
                </div>
            )}
            <div className="card-page-body">
                <ActiveCardsSection
                    selectedCardId={selectedCardId}
                    onSelectCard={setSelectedCardId}
                />
                <CardSummarySection selectedCardId={selectedCardId} />
            </div>
        </>
    )
}