export default function Hero() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-20 w-72 h-72 rounded-full blur-3xl bg-primary"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block mb-6 px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold tracking-wide">
              ✓ TECHNOLOGIE AUDITIVE HAUT DE GAMME
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Redécouvrez le
              <span className="text-primary block"> Monde du Son</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Audioson propose des appareils auditifs exclusifs fabriqués en Amérique avec la technologie 3D la plus avancée. Antibruits, antichocs, et conçus pour votre confort absolu.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-semibold">
                Découvrir nos Produits
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary rounded-md hover:bg-primary hover:text-primary-foreground transition-all font-semibold">
                En Savoir Plus
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 flex items-center justify-center aspect-square">
              <img
                src="/hearing-aids-device-premium-technology.jpg"
                alt="Appareil auditif Audioson Premium"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
