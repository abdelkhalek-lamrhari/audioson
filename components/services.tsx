export default function Services() {
  const services = [
    {
      title: 'Vente d\'Appareils',
      description: 'Découvrez notre large gamme d\'appareils auditifs sélectionnés pour leur qualité et leur performance.',
      image: '/hearing-aid-store-sales.jpg',
    },
    {
      title: 'Réparation Professionnelle',
      description: 'Service rapide et professionnel pour maintenir vos appareils en excellent état de fonctionnement.',
      image: '/repair-service-technician.jpg',
    },
    {
      title: 'Maintenance & Support',
      description: 'Support continu et maintenance régulière pour garantir la longévité de vos appareils.',
      image: '/support-maintenance-help.jpg',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold tracking-wide">
            SERVICES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Vente, Réparation & <span className="text-primary">Maintenance</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Une approche globale pour tous vos besoins en matière d\'appareils auditifs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-6 aspect-square">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
