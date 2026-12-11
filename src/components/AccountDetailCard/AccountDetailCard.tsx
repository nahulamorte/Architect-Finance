import './AccountDetailCard.css'
import {Copy, CopyCheck, List} from "lucide-react";
import {formatCurrency} from "../../utils/formatters.ts";
import {useState} from "react";

export interface AccountDetailCardProps {
    title: string;
    description: string;
    amount: number;
    currency: string;
    code: 'CVU' | 'IBAN' | 'CBU';
    alias: string
    numberCode: string;
    onViewMovements: () => void
}

export default function AccountDetailCard({
                                              title,
                                              description = 'Fondos operativos',
                                              amount = 5000,
                                              currency = 'ARS',
                                              code = 'CVU',
                                              alias = 'user_internacional',
                                              numberCode = '123151323553',
                                              onViewMovements
                                          }: AccountDetailCardProps) {
    const [copiedField, setCopiedField] = useState<'code' | 'alias' | null>(null);

    const handleCopied = (value: string, field: 'code' | 'alias') => {
        navigator.clipboard.writeText(value);
        setCopiedField(field);
        setTimeout(() => {
            setCopiedField(null);
        }, 400);
    };

    return (
        <section className="account-detail-card">
            <div className="account-detail-card-header">
                <div className="header-info">
                    <h2 className="account-detail-card-title">{title}</h2>
                    <p>{description}</p>
                </div>

                <span className="status-account">
                  <span className="status-separator">•</span>
                  Activa
              </span>
            </div>
            <div className="account-detail-card-balance">
              <span className="balance-value">
                  {formatCurrency(amount)}
              </span>
                <span>{currency}</span>
            </div>
            <div className="account-detail-card-content">
                <div className="user-info-container">
                    <span className="code-type">
                        {code}
                    </span>
                    <span className="code">{numberCode}</span>
                    <button
                        type="button"
                        className="btn-copy-icon"
                        aria-label={`Copiar ${code}`}
                        onClick={() => handleCopied(numberCode, 'code')}
                    >
                        {copiedField === 'code' ? <CopyCheck size={13} color="var(--color-success)"/> : <Copy size={13}/>}
                    </button>
                </div>
                <div className="user-info-container">
                    <span className="code-type"> Alias </span>
                    <span className="code">{alias}</span>
                    <button
                        type="button"
                        className="btn-copy-icon"
                        aria-label="Copiar alias"
                        onClick={() => handleCopied(alias, 'alias')}
                    >
                        {copiedField === 'alias' ? <CopyCheck size={13} color="var(--color-success)"/> : <Copy size={13}/>}
                    </button>
                </div>
            </div>

            <div className="account-detail-card-action">
                <button
                    type="button"
                    onClick={onViewMovements}
                    className="account-detail-action-button">
                    <List size={15}/>
                    <span>Ver movimientos</span>
                </button>
            </div>
        </section>
    );
}
