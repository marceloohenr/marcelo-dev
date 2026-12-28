import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { services } from '../data/services';
import { contactInfo } from '../data/contact';
import { siteMetadata } from '../data/site';
import { buildWhatsappUrl } from '../utils/contact';
import { useLanguage } from '../i18n/LanguageContext';

export default function WhatsAppButton() {
  const { page, t } = useLanguage();
  const service = services.find(item => item.id === page);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const inView = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      });
      setVisible(inView.size === 0);
    });
    document.querySelectorAll('#inicio, #contato, .service-card, .project-afterword a, .detail-case a, .service-example, footer')
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return <a data-service={service?.id} href={buildWhatsappUrl(contactInfo.whatsappNumber, t(service?.inquiry ?? siteMetadata.budgetMessage))} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" data-visible={visible} aria-hidden={!visible} tabIndex={visible ? 0 : -1} aria-label={t('Conversar no WhatsApp')}><MessageCircle size={22} aria-hidden="true" /><span>{t('Vamos conversar?')}</span></a>;
}
