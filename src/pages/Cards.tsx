import './Cards.css'
import { Plus, Banknote  } from 'lucide-react'
import ActionButton from "../components/ActionButton/ActionButton.tsx";
import ActiveCardsSection from "../components/ActiveCardsSection/ActiveCardsSection.tsx";
import CardSummarySection from "../components/CardSummarySection/CardSummarySection.tsx";


export default function Cards(){
    return(
        <>
            <header className="card-page-header">
                <div className="card-header-presentation">
                    <h1>Mis Tarjetas</h1>
                    <p className="card-header-description">Administra tus tarjetas fisicas y virtuales, limites y consumos</p>
                </div>
                <div className="card-header-btns">
                    <ActionButton icon={Plus} label={"Solicitar nueva tarjeta"} />
                    <button className="pay-btn" type={"button"}>
                        <Banknote size={15}/>
                        <span>Pagar resumen</span>
                    </button>

                </div>
            </header>
            <div className="card-page-body">
                <ActiveCardsSection />
                <CardSummarySection />
            </div>
        </>
    )
}