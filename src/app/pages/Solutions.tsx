import { Link } from "react-router";
import {
  Smartphone,
  Database,
  Lock,
  BarChart3,
  Radio,
  Cloud,
  ArrowRight,
  Check,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Solutions() {
  const solutions = [
    {
      icon: Smartphone,
      title: "Tarjetas SIM M2M/IoT",
      description: "SIMs especializadas para dispositivos IoT con cobertura multi-operador y multi-país.",
      features: [
        "Formato estándar, Micro, Nano y eSIM",
        "Resistentes a condiciones extremas",
        "Vida útil extendida de 10+ años",
        "Activación remota y gestión en línea",
      ],
    },
    {
      icon: Database,
      title: "Plataforma de Gestión",
      description: "Panel de control centralizado para administrar todas sus SIMs y dispositivos.",
      features: [
        "Visualización en tiempo real",
        "Alertas y notificaciones automáticas",
        "Reportes personalizados",
        "API RESTful completa",
      ],
    },
    {
      icon: Lock,
      title: "Seguridad IoT",
      description: "Proteja sus dispositivos y datos con nuestras soluciones de seguridad avanzadas.",
      features: [
        "VPN privada dedicada",
        "Firewall personalizable",
        "Encriptación de extremo a extremo",
        "Control de acceso por dispositivo",
      ],
    },
    {
      icon: Radio,
      title: "Conectividad Global",
      description: "Acceso a más de 600 redes en 180+ países con un solo SIM.",
      features: [
        "Roaming automático inteligente",
        "Multi-IMSI para redundancia",
        "Optimización de costos por región",
        "Cobertura 2G/3G/4G/LTE-M/NB-IoT",
      ],
    },
    {
      icon: Cloud,
      title: "Integración Cloud",
      description: "Conecte sus dispositivos IoT con las principales plataformas cloud.",
      features: [
        "Integración AWS IoT Core",
        "Soporte Azure IoT Hub",
        "Compatible con Google Cloud IoT",
        "Webhooks personalizados",
      ],
    },
    {
      icon: BarChart3,
      title: "Análisis y Reportes",
      description: "Tome decisiones informadas con análisis detallados de uso y rendimiento.",
      features: [
        "Dashboard interactivo",
        "Análisis de consumo de datos",
        "Métricas de rendimiento de red",
        "Exportación de datos CSV/PDF",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl mb-6">
            Soluciones Completas de Conectividad IoT
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Desde la tarjeta SIM hasta la plataforma de gestión, tenemos todo lo que necesita para impulsar su proyecto IoT.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-secondary rounded-full w-14 h-14 flex items-center justify-center mb-4">
                    <solution.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mb-2">{solution.title}</h3>
                  <p className="text-muted-foreground">{solution.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl mb-12 text-center">
            Especificaciones Técnicas
          </h2>

          <Tabs defaultValue="coverage" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8">
              <TabsTrigger value="coverage">Cobertura</TabsTrigger>
              <TabsTrigger value="technology">Tecnología</TabsTrigger>
              <TabsTrigger value="api">API</TabsTrigger>
            </TabsList>

            <TabsContent value="coverage" className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="mb-4">Alcance Global</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="mb-3">Latinoamérica</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Chile - Cobertura completa</li>
                        <li>• Argentina, Brasil, Perú</li>
                        <li>• México, Colombia, Uruguay</li>
                        <li>• Todos los países de LATAM</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-3">Internacional</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Europa - 40+ países</li>
                        <li>• América del Norte</li>
                        <li>• Asia-Pacífico</li>
                        <li>• África y Medio Oriente</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="technology" className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="mb-4">Tecnologías Soportadas</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="mb-3">Redes Celulares</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• 2G/EDGE - Legacy support</li>
                        <li>• 3G/HSPA - Alta compatibilidad</li>
                        <li>• 4G/LTE - Velocidad óptima</li>
                        <li>• LTE-M - Low power IoT</li>
                        <li>• NB-IoT - Ultra low power</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-3">Formatos de SIM</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Standard SIM (2FF)</li>
                        <li>• Micro SIM (3FF)</li>
                        <li>• Nano SIM (4FF)</li>
                        <li>• eSIM (MFF2)</li>
                        <li>• SIM Industrial soldable</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="api" className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="mb-4">API RESTful</h3>
                  <p className="text-muted-foreground mb-4">
                    Nuestra API completa le permite gestionar todos los aspectos de sus SIMs de forma programática.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="mb-3">Funcionalidades</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Activar/desactivar SIMs</li>
                        <li>• Consultar uso de datos</li>
                        <li>• Configurar límites de consumo</li>
                        <li>• Gestionar alertas</li>
                        <li>• Acceso a estadísticas</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-3">Características</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Autenticación OAuth 2.0</li>
                        <li>• Rate limiting configurable</li>
                        <li>• Webhooks en tiempo real</li>
                        <li>• Documentación completa</li>
                        <li>• SDKs disponibles</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            ¿Necesita Una Solución Personalizada?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Nuestro equipo de expertos puede ayudarle a diseñar la solución perfecta para su proyecto.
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
