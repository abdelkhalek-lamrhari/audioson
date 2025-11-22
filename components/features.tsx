import { Zap, Shield, Leaf, Factory, Headphones, Crown } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Technologie 3D',
    description: 'Fabriqués avec la technologie 3D la plus avancée pour un ajustement parfait et un confort maximal.',
  },
  {
    icon: Shield,
    title: 'Antibruits Avancé',
    description: 'Filtrage intelligent du bruit ambiant pour une expérience auditive cristalline et naturelle.',
  },
  {
    icon: Leaf,
    title: 'Antiteau Certifié',
    description: 'Protection complète contre l\'humidité et l\'eau pour une durabilité exceptionnelle.',
  },
  {
    icon: Factory,
    title: 'Fabrication Américaine',
    description: 'Produits exclusifs fabriqués aux États-Unis avec les standards de qualité les plus élevés.',
  },
  {
    icon: Headphones,
    title: 'Service Premium',
    description: 'Réparation et maintenance professionnelle pour garantir la longévité de vos appareils.',
  },
  {
    icon: Crown,
    title: 'Exclusivité',
    description: 'Accès à des modèles exclusifs non disponibles ailleurs sur le marché.',
  },
]

export default function Features() {
  return (
    <section className="py-20 md:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold tracking-wide">
            ✓ NOS AVANTAGES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Qualité <span className="text-primary">Exceptionnelle</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-background rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
