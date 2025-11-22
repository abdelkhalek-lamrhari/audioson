export default function Innovation() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <div className="bg-muted rounded-lg overflow-hidden aspect-square">
              <img
                src="/team-working-innovation-lab.jpg"
                alt="Innovation et Excellence"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Excellence &
              <span className="text-primary block"> Innovation</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Audioson s\'est positionnée comme leader de l\'innovation dans le secteur des appareils auditifs. Notre équipe dédiée œuvre continuellement pour développer des solutions révolutionnaires qui améliorent la qualité de vie de nos clients.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">✓</span>
                <span className="text-foreground">Recherche et développement continus</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">✓</span>
                <span className="text-foreground">Technologie propriétaire brevetée</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">✓</span>
                <span className="text-foreground">Partenariats avec les meilleurs fabricants</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">✓</span>
                <span className="text-foreground">Certifications internationales</span>
              </li>
            </ul>

            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-semibold">
              En Savoir Plus
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
