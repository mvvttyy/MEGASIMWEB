import { Wifi, Globe, Shield, Zap, BarChart3, Settings } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function Solutions() {
  const solutions = [
    {
      icon: <Wifi className="h-10 w-10 text-[#0066CC]" />,
      title: 'Conectividad M2M',
      description: 'Tarjetas SIM especializadas para dispositivos IoT con planes flexibles y gestión centralizada.',
    },
    {
      icon: <Globe className="h-10 w-10 text-[#0066CC]" />,
      title: 'Cobertura Global',
      description: 'Acceso a más de 600 operadores en 190 países con una sola SIM, sin complicaciones de roaming.',
    },
    {
      icon: <Shield className="h-10 w-10 text-[#0066CC]" />,
      title: 'Seguridad Avanzada',
      description: 'Protección de datos de extremo a extremo con encriptación y VPN privada para tus dispositivos.',
    },
    {
      icon: <Zap className="h-10 w-10 text-[#0066CC]" />,
      title: 'Activación Instantánea',
      description: 'Despliega y activa tus dispositivos en minutos con nuestra plataforma de gestión intuitiva.',
    },
    {
      icon: <BarChart3 className="h-10 w-10 text-[#0066CC]" />,
      title: 'Análisis en Tiempo Real',
      description: 'Monitorea el consumo de datos, estado de dispositivos y métricas de rendimiento en tiempo real.',
    },
    {
      icon: <Settings className="h-10 w-10 text-[#0066CC]" />,
      title: 'API Flexible',
      description: 'Integra fácilmente nuestra conectividad con tu plataforma mediante nuestras APIs RESTful.',
    },
  ];

  return (
    <section id="soluciones" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
            Soluciones IoT Completas
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Todo lo que necesitas para conectar, gestionar y escalar tus dispositivos IoT
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mb-4">{solution.icon}</div>
                <CardTitle className="text-xl text-gray-900">{solution.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {solution.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
