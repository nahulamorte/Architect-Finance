import './ActiveCardsSection.css'
import Card from "../Card/Card.tsx";
import ActionButton from "../ActionButton/ActionButton.tsx";
import {Eye, EyeOff, CirclePause, CirclePlay, SlidersHorizontal, PencilLine } from 'lucide-react'
import {useAuth} from "../../context/AuthContext.tsx";
import {useBanking} from "../../context/BankingContext.tsx";
import {useState} from "react";

export default function ActiveCardsSection(){
    const { user } = useAuth();
    const {bankCards, toggleFreezeCard} = useBanking();

    const [selectedCardId, setSelectedCardId] = useState<string>(bankCards[0]?.id || '');
    const [showDetails, setShowDetails] = useState<boolean>(false);

    const selectedCard = bankCards.find((c) => c.id === selectedCardId);
    const activeCount = bankCards.filter((c) => !c.isFrozen).length;

    return(
        <section className="active-cards-section">
            <div className="active-cards-header">
                <h2>Tarjetas activas</h2>
                <span className="count-cards-active">{activeCount} de {bankCards.length} habilitadas</span>
            </div>
            <div className="active-cards-content">
                {bankCards.map((cx) => {
                    const isCurrentSelected = cx.id === selectedCardId;
                    const revealCard = showDetails && isCurrentSelected;

                    return (
                        <Card
                            key={cx.id}
                            variant={cx.variant}
                            badgeText={revealCard ? `CVV ${cx.cvv}` : cx.badgeText}
                            cardNumber={revealCard ? cx.fullNumber : `•••• •••• •••• ${cx.fullNumber.slice(-4)}`}
                            ownerName={user?.name || ''}
                            expiry={cx.expiry}
                            network={cx.network}
                            isFrozen={cx.isFrozen}
                            cardType={cx.cardType}
                            isSelected={isCurrentSelected}
                            onClick={() => {
                                setSelectedCardId(cx.id);
                                setShowDetails(false);
                            }}
                        />
                    );
                })}
            </div>
            <div className="active-cards-actions">
                <ActionButton
                    icon={showDetails ? EyeOff : Eye}
                    label={showDetails ? 'Ocultar datos' : 'Ver datos / CVV'}
                    layout={"column"}
                    onClick={() => setShowDetails((prev) => !prev)}
                />
                <ActionButton
                    icon={selectedCard?.isFrozen ? CirclePlay : CirclePause}
                    label={selectedCard?.isFrozen ? 'Activar Tarjeta' : 'Pausar Tarjeta'}
                    layout={"column"}
                    onClick={() => toggleFreezeCard(selectedCardId)}
                />
                <ActionButton icon={PencilLine} label={'Configurar PIN'} layout={"column"} />
                <ActionButton icon={SlidersHorizontal} label={'Limites de Compra'} layout={"column"} />
            </div>

        </section>
    );
}