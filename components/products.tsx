"use client"

import { useState } from "react"
import Image from "next/image"

const productTypes = [
  {
    id: "ric",
    name: "RIC",
    fullName: "Receiver in Canal",
    description: "Appareil avec tube externe, discret et puissant",
    image: "/images/ric-black.png",
    colors: [
      { id: 1, name: "Beige", image: "/images/ric-beige.png", color: "#D4C5B9" },
      { id: 2, name: "Tan", image: "/images/ric-tan.png", color: "#B89968" },
      { id: 3, name: "Brown", image: "/images/ric-brown.png", color: "#8B6F47" },
      { id: 4, name: "White", image: "/images/ricwhite.png", color: "#E8E6E1" },
      { id: 5, name: "Silver", image: "/images/ric-silver.png", color: "#B8C5D6" },
      { id: 6, name: "Grey", image: "/images/ric-grey.png", color: "#808080" },
      { id: 7, name: "Black", image: "/images/ric-black.png", color: "#1A1A1A" },
    ],
  },
  {
    id: "bte",
    name: "BTE",
    fullName: "Behind the Ear",
    description: "Classique et fiable, excellent pour les pertes importantes",
    image: "/images/bte-black.png",
    colors: [
      { id: 1, name: "Black", image: "/images/bte-black.png", color: "#1A1A1A" },
      { id: 2, name: "Tan", image: "/images/bte-tan.png", color: "#B89968" },
      { id: 3, name: "Beige", image: "/images/bte-beige.png", color: "#D4C5B9" },
      { id: 4, name: "Silver", image: "/images/bte-silver.png", color: "#B8C5D6" },
      { id: 5, name: "Grey", image: "/images/bte-grey.png", color: "#808080" },
      { id: 6, name: "White", image: "/images/bte-white.png", color: "#E8E6E1" },
      { id: 7, name: "Brown", image: "/images/bte-brown.png", color: "#8B6F47" },
    ],
  },
  {
    id: "itc",
    name: "ITC",
    fullName: "In the Canal",
    description: "Compact et personnalisé, adapté à votre conque auriculaire",
    image: "/images/itc-black.png",
    colors: [{ id: 1, name: "Black", image: "/images/itc-black.png", color: "#1A1A1A" }],
  },
  {
    id: "cic",
    name: "CIC",
    fullName: "Completely in the Canal",
    description: "Le plus discret, idéal pour usage quotidien",
    image: "/images/cic-black.png",
    colors: [
      { id: 1, name: "Black", image: "/images/cic-black.png", color: "#1A1A1A" },
      { id: 2, name: "Brown Skin Tone", image: "/images/cic-brownskin.png", color: "#8B6F47" },
      { id: 3, name: "Light Skin Tone", image: "/images/cic-lightskin.png", color: "#D4A574" },
      { id: 4, name: "Soumo", image: "/images/cic-soumo.png", color: "#A0826D" },
      { id: 5, name: "Brown", image: "/images/cic-brown.png", color: "#7B5A47" },
    ],
  },
  {
    id: "iic",
    name: "IIC",
    fullName: "Invisible in the Canal",
    description: "Pratiquement invisible, le summum de la discrétion",
    image: "/images/iic-black.png",
    colors: [{ id: 1, name: "Black", image: "/images/iic-black.png", color: "#1A1A1A" }],
  },
]

const specs = [
  "Technologie 3D avancée",
  "Batterie longue durée",
  "Design ergonomique",
  "Connectivité Bluetooth",
  "Interface intuitive",
  "Garantie 3 ans",
]

export default function Products() {
  const [selectedType, setSelectedType] = useState("ric")
  const [selectedColorIndex, setSelectedColorIndex] = useState(0)

  const currentType = productTypes.find((t) => t.id === selectedType)
  const currentColor = currentType?.colors[selectedColorIndex]

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold tracking-wide">
            NOTRE GAMME
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Appareils Auditifs <span className="text-primary">Premium</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Découvrez nos 5 styles d&apos;appareils auditifs. Cliquez sur un produit pour voir ses coloris et
            caractéristiques.
          </p>
        </div>

        {/* Product Grid - Thumbnail Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16">
          {productTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => {
                setSelectedType(type.id)
                setSelectedColorIndex(0)
              }}
              className={`group relative overflow-hidden rounded-xl p-6 transition-all duration-300 transform ${
                selectedType === type.id
                  ? "ring-2 ring-primary scale-105 bg-primary/10 shadow-lg"
                  : "bg-muted hover:bg-muted/80 hover:scale-102"
              }`}
            >
              <div className="aspect-square relative mb-4 flex items-center justify-center bg-background rounded-lg overflow-hidden border border-border">
                <Image
                  src={type.image || "/placeholder.svg"}
                  alt={type.name}
                  width={180}
                  height={180}
                  className="w-full h-full object-contain transition-transform group-hover:scale-110"
                />
              </div>
              <div className="text-center">
                <p className="font-bold text-foreground text-sm md:text-base">{type.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{type.fullName}</p>
              </div>
            </button>
          ))}
        </div>

        {currentType && (
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Product Display */}
            <div className="sticky top-8">
              <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-2xl p-12 aspect-square flex items-center justify-center overflow-hidden mb-8 border border-border/50">
                <Image
                  src={currentColor?.image || currentType.colors[0].image}
                  alt={currentColor?.name || "Product"}
                  width={400}
                  height={400}
                  className="w-full h-full object-contain transition-all duration-300"
                />
              </div>

              {/* Color Selector */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <p className="text-sm font-semibold text-foreground mb-4">Choisissez votre couleur :</p>
                <div className="flex gap-3 flex-wrap">
                  {currentType.colors.map((color, index) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColorIndex(index)}
                      className={`group relative transition-all ${
                        index === selectedColorIndex ? "scale-110" : "hover:scale-105"
                      }`}
                      title={color.name}
                    >
                      <div
                        className={`w-14 h-14 rounded-full border-2 transition-all shadow-sm ${
                          index === selectedColorIndex
                            ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background shadow-md"
                            : "border-border hover:border-primary/50"
                        }`}
                        style={{ backgroundColor: color.color }}
                      />
                      <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {color.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="inline-block mb-4 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                {currentType.fullName}
              </div>

              <h3 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">{currentType.name}</h3>

              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{currentType.description}</p>

              <div className="bg-card rounded-xl p-6 mb-8 border border-border">
                <p className="text-foreground font-semibold mb-4">Couleur sélectionnée :</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full border-2 border-foreground/20 shadow-sm"
                    style={{ backgroundColor: currentColor?.color }}
                  />
                  <span className="text-lg font-medium text-foreground">{currentColor?.name}</span>
                </div>
              </div>

              {/* Specs */}
              <div className="mb-10">
                <p className="text-sm font-semibold text-foreground mb-4">Caractéristiques :</p>
                <ul className="space-y-3">
                  {specs.map((spec, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></span>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-semibold">
                Configurer mon appareil
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
