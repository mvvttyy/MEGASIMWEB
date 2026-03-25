import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { VideoPlaylist } from './figma/VideoPlaylist';
import log1 from '../vids/Log1.mp4';
import log2 from '../vids/log2.mp4';
import log3 from '../vids/log3.mp4';

export function Hero() {
  const logisticsVideos = [log1, log2, log3];

  return (
    <section className="relative bg-gradient-to-br from-[#0066CC] to-[#0052A3] text-white py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Conectividad IoT Global para tu Negocio
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-xl">
              Soluciones de conectividad M2M y IoT confiables para impulsar la transformación digital de tu empresa con cobertura en más de 190 países.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-white text-[#0066CC] hover:bg-gray-100 font-semibold"
              >
                Solicitar Demo
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white bg-transparent hover:bg-white/10 font-semibold"
              >
                Ver Soluciones
              </Button>
            </div>
            <div className="flex flex-wrap gap-8 pt-6">
              <div>
                <div className="text-3xl font-bold">190+</div>
                <div className="text-blue-100 text-sm uppercase tracking-wider">Países</div>
              </div>
              <div>
                <div className="text-3xl font-bold">600+</div>
                <div className="text-blue-100 text-sm uppercase tracking-wider">Operadores</div>
              </div>
              <div>
                <div className="text-3xl font-bold">99.9%</div>
                <div className="text-blue-100 text-sm uppercase tracking-wider">Uptime</div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <VideoPlaylist
              sources={logisticsVideos}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}


