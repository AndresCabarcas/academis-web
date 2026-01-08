import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
    return (
        <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div>
                        <div className="mb-6 -ml-4">
                            <Logo className="w-40" showText={true} />
                        </div>
                        <p className="text-slate-500 mb-6">
                            La plataforma de gestión escolar diseñada para el futuro de la educación.
                        </p>
                        <div className="flex gap-4 text-slate-400">
                            <a href="#" className="hover:text-violet-600 transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-violet-600 transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-violet-600 transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-violet-600 transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Producto</h4>
                        <ul className="space-y-3 text-slate-600">
                            <li><a href="#" className="hover:text-violet-600">Funcionalidades</a></li>
                            <li><a href="#" className="hover:text-violet-600">Precios</a></li>
                            <li><a href="#" className="hover:text-violet-600">Casos de Éxito</a></li>
                            <li><a href="#" className="hover:text-violet-600">Novedades</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Soporte</h4>
                        <ul className="space-y-3 text-slate-600">
                            <li><Link to="/manual" className="hover:text-violet-600">Manual de Usuario</Link></li>
                            <li><a href="#" className="hover:text-violet-600">Centro de Ayuda</a></li>
                            <li><a href="#" className="hover:text-violet-600">Documentación API</a></li>
                            <li><a href="#" className="hover:text-violet-600">Estado del Sistema</a></li>
                            <li><a href="#" className="hover:text-violet-600">Contacto</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Contacto</h4>
                        <ul className="space-y-4 text-slate-600">
                            <li className="flex items-start gap-3">
                                <Mail className="mt-1 text-violet-600 flex-shrink-0" size={18} />
                                <span>contacto@academis.com</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="mt-1 text-violet-600 flex-shrink-0" size={18} />
                                <span>+57 300 123 4567</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="mt-1 text-violet-600 flex-shrink-0" size={18} />
                                <span>Bogotá, Colombia</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Academis. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <Link to="/privacidad" className="hover:text-violet-600">Privacidad</Link>
                        <Link to="/terminos" className="hover:text-violet-600">Términos</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
