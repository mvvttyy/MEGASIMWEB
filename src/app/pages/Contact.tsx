import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Card, CardContent } from "../components/ui/card";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "info@megasim.cl",
      link: "mailto:info@megasim.cl",
    },
    {
      icon: Phone,
      title: "Teléfono",
      value: "+56 2 1234 5678",
      link: "tel:+56212345678",
    },
    {
      icon: MapPin,
      title: "Oficina",
      value: "Av. Providencia 123, Santiago, Chile",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl mb-6">Hablemos de Su Proyecto</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Nuestro equipo está listo para ayudarle a encontrar la solución perfecta de conectividad IoT para su negocio.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl mb-6">Envíenos un Mensaje</h2>
              <p className="text-muted-foreground mb-8">
                Complete el formulario y nos pondremos en contacto con usted en menos de 24 horas.
              </p>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <p className="text-green-800">
                    ¡Gracias! Hemos recibido su mensaje y nos contactaremos pronto.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Nombre Completo *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Juan Pérez"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="juan@empresa.cl"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+56 9 1234 5678"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Empresa *</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      placeholder="Nombre de la empresa"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="industry">Industria *</Label>
                  <Select
                    value={formData.industry}
                    onValueChange={(value) =>
                      setFormData({ ...formData, industry: value })
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Seleccione su industria" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="salud">Salud</SelectItem>
                      <SelectItem value="logistica">Logística y Transporte</SelectItem>
                      <SelectItem value="smart-cities">Smart Cities</SelectItem>
                      <SelectItem value="agricultura">Agricultura</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="utilities">Utilities y Energía</SelectItem>
                      <SelectItem value="manufactura">Manufactura</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Mensaje *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Cuéntenos sobre su proyecto IoT..."
                    rows={5}
                    className="mt-1"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-accent"
                >
                  Enviar Mensaje
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl mb-6">Información de Contacto</h2>
              <p className="text-muted-foreground mb-8">
                También puede contactarnos directamente a través de estos canales.
              </p>

              <div className="space-y-6 mb-12">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <a
                        href={info.link}
                        className="flex items-start gap-4 group"
                      >
                        <div className="bg-secondary rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                          <info.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <h3 className="mb-1">{info.title}</h3>
                          <p className="text-muted-foreground">{info.value}</p>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Office Hours */}
              <Card className="bg-gradient-to-br from-primary to-accent text-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl mb-4">Horario de Atención</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Lunes - Viernes</span>
                      <span>9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sábado</span>
                      <span>10:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Domingo</span>
                      <span>Cerrado</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/20">
                    <p className="text-blue-100">
                      Soporte técnico disponible 24/7 para clientes Enterprise
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl mb-12 text-center">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-6">
            {[
              {
                question: "¿Cuánto tiempo toma la activación de SIMs?",
                answer:
                  "Para clientes Business y Enterprise, la activación es instantánea. Para el plan Starter, la activación ocurre en un plazo de 24 horas.",
              },
              {
                question: "¿Ofrecen periodo de prueba?",
                answer:
                  "Sí, ofrecemos un periodo de prueba de 30 días para que pueda evaluar nuestro servicio sin compromiso.",
              },
              {
                question: "¿Qué tipo de soporte técnico incluyen?",
                answer:
                  "Todos los planes incluyen soporte por email. Los planes Business y Enterprise incluyen soporte prioritario 24/7 por teléfono y chat.",
              },
              {
                question: "¿Puedo cambiar de plan más adelante?",
                answer:
                  "Absolutamente. Puede actualizar o cambiar su plan en cualquier momento según las necesidades de su proyecto.",
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
