import PageLayout, { Breadcrumbs, ContactCta } from '../components/PageLayout.jsx'
import RichText from '../components/RichText.jsx'
import { offer } from '../content/offer.js'

// Página de la oferta vigente. El título, las condiciones y la fecha deben ser
// idénticos a la publicación de tipo "Oferta" de la ficha de Google Business.
export default function OfferPage() {
  return (
    <PageLayout>
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: offer.breadcrumb }]} />

      <header className="content-hero">
        <p className="eyebrow">{offer.eyebrow}</p>
        <h1>{offer.title}</h1>
        <p className="content-lead">{offer.summary}</p>
        <p className="service-price">
          <strong>Gratis y sin compromiso.</strong> Válida hasta el {offer.validUntilLabel}.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={offer.whatsappUrl} target="_blank" rel="noreferrer">
            Pedir mi revisión por WhatsApp
          </a>
          <a className="button button-secondary" href="/contacto/">
            Pedirla por email
          </a>
        </div>
      </header>

      <article className="prose">
        <RichText blocks={offer.blocks} />
      </article>

      <ContactCta
        title="¿Quieres tu revisión gratuita?"
        text="Escríbeme con la dirección de tu web o el nombre de tu negocio en Google y te respondo con tus 3 puntos de mejora."
      />
    </PageLayout>
  )
}
