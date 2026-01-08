import React, { useEffect } from 'react';

export default function Terms() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-32 pb-20 container-custom max-w-4xl">
            <h1 className="text-4xl font-heading font-bold text-slate-900 mb-8">Términos y Condiciones</h1>

            <div className="prose prose-slate prose-lg max-w-none text-slate-600">
                <p className="lead">
                    Bienvenido a Academis. Al usar nuestra plataforma, aceptas los siguientes términos de servicio.
                </p>

                <h3>1. Uso del Servicio</h3>
                <p>
                    Academis proporciona herramientas de gestión escolar. Usted es responsable de mantener la confidencialidad de su cuenta y contraseña.
                </p>

                <h3>2. Suscripciones y Pagos</h3>
                <p>
                    El servicio se ofrece bajo modelos de suscripción. Los pagos se realizan por adelantado y no son reembolsables salvo indicación expresa de la ley.
                </p>

                <h3>3. Propiedad Intelectual</h3>
                <p>
                    Todo el contenido, marcas y código fuente de Academis son propiedad exclusiva de la empresa.
                </p>

                <h3>4. Limitación de Responsabilidad</h3>
                <p>
                    Academis no se hace responsable por daños indirectos derivados del uso o imposibilidad de uso del servicio.
                </p>
            </div>
        </div>
    );
}
