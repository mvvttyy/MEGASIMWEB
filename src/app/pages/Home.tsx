import { Link } from "react-router";
import { ArrowRight, Wifi, Shield, BarChart3, Globe, CheckCircle, Zap } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { VideoWithFallback } from "../components/figma/VideoWithFallback";
import { VideoPlaylist } from "../components/figma/VideoPlaylist";
import log1 from "../../vids/Log1.mp4";
import log2 from "../../vids/log2.mp4";
import log3 from "../../vids/log3.mp4";
import ag1 from "../../vids/ag1.mp4";
import ag2 from "../../vids/ag2.mp4";
import ret1 from "../../vids/ret1.mp4";
import ret2 from "../../vids/ret2.mp4";
import en1 from "../../vids/en1.mp4";
import en2 from "../../vids/en2.mp4";

export default function Home() {
  const logisticsVideos = [log1, log2, log3];
  const agricultureVideos = [ag1, ag2];
  const retailVideos = [ret1, ret2];
  const energyVideos = [en1, en2];
  const features = [
    {
      icon: Wifi,
      title: "Conectividad Global",
      description: "Cobertura en más de 180 países con múltiples operadores para garantizar la mejor conexión.",
    },
    {
      icon: Shield,
      title: "Seguridad Avanzada",
      description: "Protección de extremo a extremo con encriptación y VPN privada para sus dispositivos IoT.",
    },
    {
      icon: BarChart3,
      title: "Análisis en Tiempo Real",
      description: "Monitoree y gestione todos sus dispositivos desde una plataforma centralizada.",
    },
    {
      icon: Zap,
      title: "Activación Instantánea",
      description: "Despliegue rápido de SIMs con activación en minutos, no en días.",
    },
  ];

  const industries = [
    {
      title: "Logística",
      video: logisticsVideos,
      description: "Seguimiento de flotas y gestión de cadena de suministro",
      isPlaylist: true,
    },
    {
      title: "Agricultura",
      video: agricultureVideos,
      description: "Monitoreo de cultivos y optimización de recursos",
      isPlaylist: true,
    },
    {
      title: "Retail",
      video: retailVideos,
      description: "Soluciones conectadas para el comercio moderno y puntos de venta",
      isPlaylist: true,
    },
    {
      title: "Energía",
      video: energyVideos,
      description: "Monitoreo de redes eléctricas y gestión de recursos energéticos",
      isPlaylist: true,
    },
  ];

  const benefits = [
    "Sin contratos a largo plazo ni costos ocultos",
    "Soporte técnico 24/7 en español",
    "Facturación flexible por uso real",
    "Integración API fácil y documentada",
    "Panel de control intuitivo",
    "Escalabilidad garantizada",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-accent text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl mb-6">
                Conectividad IoT Que Impulsa el Futuro
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Soluciones de conectividad M2M y IoT confiables para empresas que buscan transformar sus operaciones con tecnología inteligente.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contacto">
                  <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                    Comenzar Ahora
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/soluciones">
                  <Button size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white/10">
                    Ver Soluciones
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <VideoPlaylist
                sources={logisticsVideos}
                className="rounded-lg shadow-2xl w-full aspect-video object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">
              ¿Por Qué Elegir MegaSIM?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ofrecemos las herramientas y la infraestructura que necesita para escalar su solución IoT de manera eficiente y segura.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardContent className="pt-6">
                  <div className="bg-secondary rounded-full w-14 h-14 flex items-center justify-center mb-4">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">
              Industrias Que Transformamos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Soluciones especializadas para diferentes sectores que requieren conectividad confiable y segura.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <Link to="/industrias" key={index}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <div className="aspect-video overflow-hidden">
                    {industry.isPlaylist ? (
                      <VideoPlaylist
                        sources={industry.video as string[]}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <VideoWithFallback
                        src={industry.video as string}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="mb-2">{industry.title}</h3>
                    <p className="text-sm text-muted-foreground">{industry.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6">
                Beneficios Que Marcan la Diferencia
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Trabajamos para que su experiencia con conectividad IoT sea simple, transparente y efectiva desde el primer día.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-8 md:p-12 text-white">
              <Globe className="h-16 w-16 mb-6" />
              <h3 className="text-2xl md:text-3xl mb-4">
                Cobertura Global
              </h3>
              <p className="text-lg text-blue-100 mb-6">
                Conecte sus dispositivos en cualquier parte del mundo con nuestra red de operadores asociados en más de 180 países.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Roaming inteligente automático</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Cambio de operador sin intervención</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Tarifa única sin sobrecostos</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            ¿Listo Para Conectar Su Negocio?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Comience hoy mismo con una prueba gratuita y descubra cómo MegaSIM puede transformar su operación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contacto">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                Solicitar Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/soluciones">
              <Button size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white/10">
                Explorar Soluciones
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
