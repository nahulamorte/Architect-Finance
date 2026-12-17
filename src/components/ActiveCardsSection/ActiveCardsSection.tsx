import './ActiveCardsSection.css'
import Card from "../Card/Card.tsx";
import ActionButton from "../ActionButton/ActionButton.tsx";
import {Eye, CirclePause, SlidersHorizontal, PencilLine } from 'lucide-react'
import {useAuth} from "../../context/AuthContext.tsx";

export default function ActiveCardsSection(){
    const { user } = useAuth();

    return(
        <section className="active-cards-section">
            <div className="active-cards-header">
                <h2>Tarjetas activas</h2>
                <span className="count-cards-active">x de x habilitadas</span>
            </div>
            <div className="active-cards-content">
                <Card variant={"metal"}
                      cardNumber={"xxxx xxxx xxxx xxxx"}
                      ownerName={user?.name || "Nombre"}
                      expiry={"7/28"}
                      network={"visa"}
                />
                <Card
                    variant={"virtual"}
                    cardNumber={"xxxx xxxx xxxx xxxx"}
                    ownerName={user?.name || "Nombre"}
                    expiry={""}
                    network={"mastercard"}
                />
            </div>
            <div className="active-cards-actions">
                <ActionButton icon={Eye} label={'Ver datos / CVV'} layout={"column"} />
                <ActionButton icon={CirclePause} label={'Pausar Tarjeta'} layout={"column"} />
                <ActionButton icon={PencilLine} label={'Configurar PIN'} layout={"column"} />
                <ActionButton icon={SlidersHorizontal} label={'Limites de Compra'} layout={"column"} />
            </div>

        </section>
    );
}