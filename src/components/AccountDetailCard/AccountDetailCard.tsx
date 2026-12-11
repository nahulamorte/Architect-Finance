import './AccountDetailCard.css'
import {Copy, List} from "lucide-react";
import {formatCurrency} from "../../utils/formatters.ts";

export interface AccountDetailCardProps {
    title: string;
    description: string;
    amount: number;
    currency: string;
    code: 'CVU' | 'IBAN';
    alias: string
    numberCode: string;
    onViewMovements: () => void
}

export default function AccountDetailCard({
                                              title = 'CUENTA INTERNACIONAL',
                                              description = 'Fondos operativos',
                                              amount = 5000,
                                              currency = 'ARS',
                                              code = 'CVU',
                                              alias = 'user_internacional',
                                              numberCode = '123151323553',
                                              onViewMovements
                                          }: AccountDetailCardProps) {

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
                    <Copy size={15}/>
                </div>
                <div className="user-info-container">
                    <span className="code-type"> Alias </span>
                    <span className="code">{alias}</span>
                    <Copy size={15}/>
                </div>
            </div>

            <div className="account-detail-card-action">
                <button
                    onClick={onViewMovements}
                    className="account-detail-action-button">
                    <List size={15}/>
                    <span>Ver movimientos</span>
                </button>
            </div>
        </section>
    );
}
