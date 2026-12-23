import {X} from "lucide-react";
import {useState} from "react";

interface LimitModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSaveLimit: (newLimit: number) => void;
}

export default function LimitModal({
                                     isOpen,
                                     onClose,
                                     onSaveLimit,
                                 }: LimitModalProps){
    const [error, setError] = useState<string>('');
    const [limit, setLimit] = useState<string>('');
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        const numericLimit = parseFloat(limit);
        if (numericLimit <= 0 || isNaN(numericLimit)){
            setError('Por favor ingrese un Limite válido y positivo');
            return;
        } else {
            onSaveLimit(numericLimit);
        }
        setLimit('');
        onClose();

    }

    if (!isOpen){
        return null;
    }
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>Cambiar Limite</h3>
                    <button type="button" className="btn-close" onClick={onClose} aria-label="Cerrar modal">
                        <X size={20}/>
                    </button>
                </div>
                <form className="modal-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Ingrese el nuevo Limite</label>
                        <input
                            type="number"
                            value={limit}
                            onChange={(e) => {
                                setLimit(e.target.value);
                                if (error) setError('');
                            }}
                            placeholder="Ej. 25000"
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
                            Guardar Limite
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

}