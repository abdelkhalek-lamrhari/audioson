export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">Audioson</h3>
            <p className="text-sm opacity-75">
              Appareils auditifs premium fabriqués en Amérique avec la technologie la plus avancée.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">Produits</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Appareils Auditifs</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Accessoires</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Garantie</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">Services</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Réparation</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Maintenance</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">À Propos</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Qui Sommes-nous</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Mentions Légales</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Conditions d\'Utilisation</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-75">
            <p>&copy; 2025 Audioson. Tous droits réservés.</p>
            <p>Conçu avec excellence et innovation</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
