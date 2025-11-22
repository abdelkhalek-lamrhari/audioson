export default function CTA() {
  return (
    <section className="py-20 md:py-32 bg-primary/5">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
          Prêt à Redécouvrir le <span className="text-primary">Son</span> ?
        </h2>

        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Prenez rendez-vous avec nos experts pour découvrir comment nos appareils auditifs peuvent transformer votre vie.
        </p>

        <button className="px-8 py-4 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-semibold text-lg">
          Prendre un Rendez-vous
        </button>
      </div>
    </section>
  )
}
