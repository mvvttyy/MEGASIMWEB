import { Truck, Building2, Factory, Car, Leaf, Heart } from 'lucide-react';
import { VideoPlaylist } from './figma/VideoPlaylist';
import sm1 from '../vids/sm1.mp4';
import sm2 from '../vids/sm2.mp4';

export function Industries() {
  const smartCitiesVideos = [sm1, sm2];
  const industries = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: 'Logística y Transporte',
      description: 'Rastreo de flotas, gestión de activos y optimización de rutas en tiempo real.',
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Smart Cities',
      description: 'Iluminación inteligente, gestión de residuos y monitoreo ambiental urbano.',
    },
    {
      icon: <Factory className="h-8 w-8" />,
      title: 'Industria 4.0',
      description: 'Automatización de procesos, mantenimiento predictivo y control de calidad.',
    },
    {
      icon: <Car className="h-8 w-8" />,
      title: 'Automotriz',
      description: 'Vehículos conectados, telemática y servicios de asistencia en carretera.',
    },
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'Agricultura Inteligente',
      description: 'Monitoreo de cultivos, control de riego y gestión de maquinaria agrícola.',
    },
  ];

  return (
    <section id="industrias" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl mb-6 text-gray-900 font-bold">
              Industrias que Transformamos
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Nuestras soluciones de conectividad IoT impulsan la innovación en múltiples sectores industriales, permitiendo a las empresas optimizar operaciones y crear nuevos modelos de negocio.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {industries.map((industry, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-[#0066CC]">
                    {industry.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {industry.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {industry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
            <VideoPlaylist
              sources={smartCitiesVideos}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

