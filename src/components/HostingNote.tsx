import { Server } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';

export default function HostingNote() {
  const { t } = useLanguage();
  return (
    <Reveal className="hosting-note">
      <Server aria-hidden="true" />
      <div>
        <h3>{t('Hospedagem e manutenção do seu site.')}</h3>
        <p>{t('Nos projetos que desenvolvo, também posso cuidar da publicação e administrar o servidor virtual onde o site funciona. Hospedagem, manutenção e suporte são opcionais, com condições e valores combinados à parte.')}</p>
      </div>
    </Reveal>
  );
}
