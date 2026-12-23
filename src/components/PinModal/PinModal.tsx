import './PinModal.css';
import {X} from "lucide-react";
import {useState} from "react";

interface PinModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSavePin: (pin: string) => void;
}

export default function PinModal({
                                         isOpen,
                                         onClose,
                                         onSavePin,
                                     }: PinModalProps){
    const [error, setError] = useState<string>('');
    const [pin, setPin] = useState<string>('');
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        if (!/^\d{4}$/.test(pin)){
            setError('El PIN debe tener exactamente 4 dígitos numéricos');
            return;
        } else {
            onSavePin(pin)
        }
        setPin('');
        onClose();

    }

    if (!isOpen){
        return null;
    }
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>Cambiar PIN</h3>
                    <button type="button" className="btn-close" onClick={onClose} aria-label="Cerrar modal">
                        <X size={20}/>
                    </button>
                </div>
                <form className="modal-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Ingrese el nuevo PIN</label>
                        <input
                            type="password"
                            minLength={4}
                            maxLength={4}
                            value={pin}
                            inputMode={"numeric"}
                            onChange={(e) => {
                                setPin(e.target.value.replace(/\D/g, ''));
                                if (error) setError('');
                            }}
                            placeholder="••••"
                        />
                    </div>
                    {error && (
                        <div className="form-error">
                            <span>{error}</span>
                        </div>
                    )}
                    <div className="modal-actions">
                        <button type="button" className="btn-cancel" onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn-confirm">
                            Guardar PIN
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

}