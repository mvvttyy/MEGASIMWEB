import { Link } from "react-router";
import {
  Heart,
  Truck,
  Building2,
  Sprout,
  ShoppingCart,
  Gauge,
  Factory,
  Zap,
  ArrowRight,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { VideoWithFallback } from "../components/figma/VideoWithFallback";
import { VideoPlaylist } from "../components/figma/VideoPlaylist";
import log1 from "../../vids/Log1.mp4";
import log2 from "../../vids/log2.mp4";
import log3 from "../../vids/log3.mp4";
import sm1 from "../../vids/sm1.mp4";
import sm2 from "../../vids/sm2.mp4";
import ag1 from "../../vids/ag1.mp4";
import ag2 from "../../vids/ag2.mp4";
import ret1 from "../../vids/ret1.mp4";
import ret2 from "../../vids/ret2.mp4";
import en1 from "../../vids/en1.mp4";
import en2 from "../../vids/en2.mp4";

export default function Industries() {
  const logisticsVideos = [log1, log2, log3];
  const smartCitiesVideos = [sm1, sm2];
  const agricultureVideos = [ag1, ag2];
  const retailVideos = [ret1, ret2];
  const energyVideos = [en1, en2];
  const industries = [
    {
      icon: Truck,
      title: "Logística y Transporte",
      video: logisticsVideos,
      isPlaylist: true,
      description: "Seguimiento y gestión de flotas en tiempo real",
      useCases: [
        "Rastreo GPS de vehículos",
        "Gestión de flotas",
        "Seguimiento de mercancías",
        "Optimización de rutas",
      ],
      benefits: [
        "Reducción de costos operativos",
        "Mayor seguridad de la carga",
        "Mejor planificación de rutas",
        "Informes detallados de rendimiento",
      ],
    },
    {
      icon: Building2,
      title: "Smart Cities",
      video: smartCitiesVideos,
      isPlaylist: true,
      description: "Infraestructura inteligente para ciudades del futuro",
      useCases: [
        "Iluminación pública inteligente",
        "Gestión de residuos",
        "Monitoreo ambiental",
        "Estacionamiento inteligente",
      ],
      benefits: [
        "Eficiencia energética",
        "Reducción de costos municipales",
        "Mejor calidad de vida ciudadana",
        "Sostenibilidad ambiental",
      ],
    },
    {
      icon: Sprout,
      title: "Agricultura",
      video: agricultureVideos,
      isPlaylist: true,
      description: "Tecnología para agricultura de precisión",
      useCases: [
        "Monitoreo de cultivos",
        "Sensores de humedad del suelo",
        "Automatización de riego",
        "Control de ganado",
      ],
      benefits: [
        "Optimización de recursos hídricos",
        "Aumento de productividad",
        "Reducción de costos",
        "Toma de decisiones basada en datos",
      ],
    },
    {
      icon: ShoppingCart,
      title: "Retail",
      video: retailVideos,
      isPlaylist: true,
      description: "Soluciones conectadas para el comercio moderno",
      useCases: [
        "Puntos de venta móviles",
        "Gestión de inventario",
        "Señalización digital",
        "Kioscos interactivos",
      ],
      benefits: [
        "Experiencia de cliente mejorada",
        "Control de inventario en tiempo real",
        "Reducción de pérdidas",
        "Análisis de comportamiento",
      ],
    },
    {
      icon: Gauge,
      title: "Utilities y Energía",
      video: energyVideos,
      isPlaylist: true,
      description: "Medición inteligente y gestión de recursos",
      useCases: [
        "Medidores inteligentes",
        "Monitoreo de redes eléctricas",
        "Gestión de agua",
        "Detección de fugas",
      ],
      benefits: [
        "Lectura automática de medidores",
        "Detección temprana de problemas",
        "Facturación precisa",
        "Reducción de pérdidas técnicas",
      ],
    },
  ];

  const stats = [
    { value: "50M+", label: "Dispositivos Conectados" },
    { value: "180+", label: "Países con Cobertura" },
    { value: "99.9%", label: "Uptime Garantizado" },
    { value: "24/7", label: "Soporte Técnico" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl mb-6">
              Soluciones IoT Para Cada Industria
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Conectividad especializada que impulsa la transformación digital en múltiples sectores.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl mb-2">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {industries.map((industry, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="bg-secondary rounded-full w-16 h-16 flex items-center justify-center mb-6">
                    <industry.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl mb-4">{industry.title}</h2>
                  <p className="text-xl text-muted-foreground mb-8">
                    {industry.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h3 className="mb-4">Casos de Uso</h3>
                      <ul className="space-y-2">
                        {industry.useCases.map((useCase, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <Zap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="mb-4">Beneficios</h3>
                      <ul className="space-y-2">
                        {industry.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <Zap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link to="/contacto">
                    <Button className="bg-primary hover:bg-accent">
                      Solicitar Información
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>

                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="rounded-2xl overflow-hidden shadow-2xl h-[300px] md:h-[400px]">
                    {industry.isPlaylist ? (
                      <VideoPlaylist
                        sources={industry.video as string[]}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <VideoWithFallback
                        src={industry.video as string}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Industries */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">
              Más Industrias Que Servimos
            </h2>
            <p className="text-xl text-muted-foreground">
              Nuestra tecnología se adapta a diversos sectores
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Factory,
                title: "Manufactura",
                description: "Automatización industrial y mantenimiento predictivo",
              },
              {
                icon: Building2,
                title: "Construcción",
                description: "Monitoreo de maquinaria y gestión de sitios",
              },
              {
                icon: Zap,
                title: "Seguridad",
                description: "Sistemas de alarma y videovigilancia conectada",
              },
              {
                icon: Truck,
                title: "Minería",
                description: "Seguimiento de equipos en zonas remotas",
              },
              {
                icon: ShoppingCart,
                title: "Vending",
                description: "Máquinas expendedoras inteligentes",
              },
            ].map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            ¿No Encuentra Su Industria?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Tenemos experiencia en múltiples sectores. Contáctenos para discutir cómo podemos ayudar a su negocio específico.
          </p>
          <Link to="/contacto">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Hablar Con Un Experto
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
