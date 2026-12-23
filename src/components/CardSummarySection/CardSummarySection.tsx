import './CardSummarySection.css';
import {MoveRight, CreditCardCheck} from 'lucide-react';
import { formatCurrency } from "../../utils/formatters.ts";
import {useBanking} from "../../context/BankingContext.tsx";

interface CardSummarySectionProps {
    selectedCardId: string;
}

export default function CardSummarySection({ selectedCardId }: CardSummarySectionProps){
    const { statementAmount, bankCards } = useBanking();
    const selectedCard = bankCards.find((c) => c.id === selectedCardId) || bankCards[0];
    const creditLimit = selectedCard?.limit || 15000;
    const availableLimit = Math.max(0, creditLimit - statementAmount);
    const percentage = creditLimit > 0 ? Math.min(100, (availableLimit / creditLimit) * 100) : 0

    return (

        <section className="card-summary-section">
            <div className="card-summary-header">
                <h3 className="card-summary-title">Resumen de Crédito y Limites</h3>
                <CreditCardCheck size={22} className="card-summary-btn-icon"/>
            </div>
            <div className="card-summary-limit-info">
                <p className="card-summary-limit-titile">
                    Límite disponible · {selectedCard?.cardType}
                </p>
                <span className="card-summary-balance">
                    <span className="card-summary-balance-value">{formatCurrency(availableLimit)} ARS</span> de {formatCurrency(creditLimit)} ARS
                </span>
                <div className="limit-flow-bar">
                    <div className="limit-flow-fill" style={{ width: `${percentage}%` }}>
                    </div>
                </div>
            </div>
            <div className="card-summary-expiry-info">
                <div className="card-summary-col-right">
                    <span className="card-summary-subtitle">PRÓXIMO VENCIMIENTO</span>
                    <span className="date-expiry">10 de junio</span>
                </div>
                <div className="card-summary-col-left">
                    <span className="card-summary-subtitle">TOTAL A PAGAR</span>
                    <span className="balance-to-pay">
                        {statementAmount <= 0 ? 'Al día' : `${formatCurrency(statementAmount)} ARS`}
                    </span>
                </div>
            </div>
            <div className="card-summary-actions">
                <button className="card-summary-action" type={"button"}>
                    <span>Ver resumen completo</span>
                    <MoveRight size={15} />
                </button>
            </div>

        </section>
    )
}
