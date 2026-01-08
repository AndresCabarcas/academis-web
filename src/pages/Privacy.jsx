import React, { useEffect } from 'react';

export default function Privacy() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-32 pb-20 container-custom max-w-4xl">
            <h1 className="text-4xl font-heading font-bold text-slate-900 mb-8">Política de Privacidad</h1>

            <div className="prose prose-slate prose-lg max-w-none text-slate-600">
                <p className="lead">
                    En Academis, nos tomamos muy en serio la privacidad de la información educativa.
                    Esta política describe cómo recopilamos, usamos y protegemos sus datos.
                </p>

                <h3>1. Información que recopilamos</h3>
                <p>
                    Recopilamos información necesaria para la prestación del servicio educativo, incluyendo:
                    nombres, identificaciones, calificaciones, asistencias y datos de contacto de estudiantes, docentes y padres.
                </p>

                <h3>2. Uso de la información</h3>
                <p>
                    La información se utiliza exclusivamente para:
                </p>
                <ul>
                    <li>Generar reportes académicos (boletines, certificados).</li>
                    <li>Permitir el acceso a la plataforma.</li>
                    <li>Mejorar nuestros servicios.</li>
                </ul>

                <h3>3. Seguridad de datos</h3>
                <p>
                    Implementamos medidas de seguridad robustas, incluyendo encriptación en tránsito y en reposo,
                    para proteger su información contra acceso no autorizado.
                </p>

                <h3>4. Contacto</h3>
                <p>
                    Si tiene preguntas sobre esta política, contáctenos en privacidad@academis.com.
                </p>
            </div>
        </div>
    );
}
