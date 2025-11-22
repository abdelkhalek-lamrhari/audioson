import { Phone, Mail, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Restons en Contact</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">Téléphone</h3>
            <p className="text-muted-foreground">+33 (0)1 23 45 67 89</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">Email</h3>
            <p className="text-muted-foreground">contact@audioson.fr</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">Adresse</h3>
            <p className="text-muted-foreground">75 Rue de la Paix, 75000 Paris</p>
          </div>
        </div>
      </div>
    </section>
  )
}
