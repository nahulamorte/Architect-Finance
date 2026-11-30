import './AccountCard.css'
import {Copy, CopyCheck} from 'lucide-react'
import {useState} from "react";

interface AccountCardProps {
    accountName: string,
    currency: string,
    identifier: string,
    identifierLabel: string,
    type: 'ahorro' | 'rendimiento',
    balance: string,
    balanceNote: string,
    noteVariant: 'muted' | 'brand',
}

export default function AccountCard({
                                        accountName,
                                        currency,
                                        identifier,
                                        identifierLabel,
                                        type,
                                        balance,
                                        balanceNote,
                                        noteVariant
                                    }: AccountCardProps) {
    const [copied, setCopied] = useState<boolean>(false);

    const handleCopied = () => {
        navigator.clipboard.writeText(identifier);
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 400);
    };

    return (
        <div className="account-card">
            <div className="card-info">
                <div className="account-card-header">
                    <span className={`status-dot ${type === 'ahorro' ? 'dot-saving' : 'dot-performance'}`}></span>
                    <h2 className="account-name">{accountName}</h2>
                    <span className="currency-type">{currency}</span>
                </div>
                <div className="account-card-identifier">
                    <span className="identifier-label">{identifierLabel}: </span>
                    <span className="identifier">{identifier}</span>
                    <button className="btn-copy-icon" aria-label="Copiar identificador" onClick={handleCopied}>
                        {copied ? <CopyCheck size={13} color="var(--color-success)"/> : <Copy size={13}/>}
                        <span style={{color: copied ? 'var(--color-success)' : undefined}}>
                              {copied ? '¡Copiado!' : 'Copiar'}
                         </span>
                    </button>
                </div>
            </div>
            <div className="card-balance">
                <h1>{balance}</h1>
                <p className={`balance-note ${noteVariant === 'brand' ? 'note-brand' : 'note-muted'}`}>
                    {balanceNote}
                </p>
            </div>
        </div>
    );
}