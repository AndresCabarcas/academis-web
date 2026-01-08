import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, School, FileText, CheckCircle, Lock, Calculator, UserPlus, Settings, Book, Briefcase, GraduationCap, LayoutDashboard, Database } from 'lucide-react';

export default function Manual() {
    return (
        <div className="pt-24 pb-16 bg-slate-50">
            <div className="container-custom">
                {/* Hero Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-4xl mx-auto mb-16"
                >
                    <div className="inline-block p-4 bg-violet-100 rounded-3xl text-violet-600 mb-6 shadow-sm">
                        <BookOpen size={40} />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-6 leading-tight">
                        Manual de Usuario <span className="text-violet-600">Academis</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed mb-12">
                        Domina la plataforma paso a paso. Una guía visual e interactiva diseñada para Directivos y Docentes.
                    </p>

                    <div className="aspect-video w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white mb-16 relative bg-slate-900">
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/tGv5k410k-Y?si=plIZRziBqmF1NAa9"
                            title="Video Tutorial Academis"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            className="absolute inset-0"
                        ></iframe>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-3 lg:sticky lg:top-32">
                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 backdrop-blur-sm bg-white/90">
                            <h3 className="font-bold text-slate-900 mb-4 px-2 uppercase text-xs tracking-wider">Tabla de Contenido</h3>
                            <nav className="space-y-1">
                                <NavItem href="#acceso" icon={<Lock size={16} />} label="1. Acceso y Seguridad" />

                                <div className="pt-4 pb-2 px-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Gestión Administrativa</div>
                                <NavItem href="#estudiantes" icon={<GraduationCap size={16} />} label="2. Estudiantes" />
                                <NavItem href="#docentes" icon={<Briefcase size={16} />} label="3. Docentes" />
                                <NavItem href="#asignaturas" icon={<Book size={16} />} label="4. Asignaturas" />
                                <NavItem href="#carga-academica" icon={<LayoutDashboard size={16} />} label="5. Carga Académica" />

                                <div className="pt-4 pb-2 px-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Configuración Avanzada</div>
                                <NavItem href="#anos-periodos" icon={<Settings size={16} />} label="6. Años y Periodos" />
                                <NavItem href="#migracion" icon={<Database size={16} />} label="7. Migración de Datos" />

                                <div className="pt-4 pb-2 px-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Módulo Docente</div>
                                <NavItem href="#notas" icon={<Calculator size={16} />} label="8. Gestión de Notas" />
                                <NavItem href="#informes" icon={<FileText size={16} />} label="9. Informes y Boletines" />
                            </nav>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-9 space-y-12">

                        {/* 1. Acceso */}
                        <Section id="acceso" title="1. Acceso a la Plataforma" icon={<Lock />}>
                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                                <div className="flex flex-col md:flex-row gap-8 items-center">
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-slate-800 mb-3">Inicio de Sesión Seguro</h3>
                                        <p className="text-slate-600 mb-4">
                                            Ingresa con tus credenciales institucionales. El sistema detectará automáticamente tu rol (Directivo o Docente) para mostrarte las herramientas correspondientes.
                                        </p>
                                        <ul className="space-y-2 text-sm text-slate-500">
                                            <li className="flex gap-2 items-center"><CheckCircle size={14} className="text-violet-500" /> Correo Institucional</li>
                                            <li className="flex gap-2 items-center"><CheckCircle size={14} className="text-violet-500" /> Contraseña personal segura</li>
                                        </ul>
                                    </div>
                                    <div className="w-full md:w-1/3 bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center justify-center">
                                        <div className="space-y-3 w-full max-w-[200px] opacity-75">
                                            <div className="h-2 bg-slate-200 rounded w-1/2"></div>
                                            <div className="h-8 bg-white rounded border border-slate-200"></div>
                                            <div className="h-8 bg-white rounded border border-slate-200"></div>
                                            <div className="h-8 bg-violet-500 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Section>

                        {/* 2. Estudiantes */}
                        <Section id="estudiantes" title="2. Gestión de Estudiantes" icon={<GraduationCap />}>
                            <StepCard
                                number="01"
                                title="Agregar Estudiante"
                                description="Ve a la sección 'Estudiantes' y haz clic en el botón 'Nuevo Estudiante'. Completa la ficha de matrícula con la información básica."
                            />
                            <StepCard
                                number="02"
                                title="Asignación de Grado"
                                description="Selecciona el grado actual del estudiante. Esto lo vinculará automáticamente a las listas de asistencia."
                            />
                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800 mt-4 flex gap-3">
                                <Settings size={18} className="flex-shrink-0 mt-0.5" />
                                <p><strong>Tip:</strong> Puedes buscar estudiantes por nombre o documento usando la barra de búsqueda superior en cualquier momento.</p>
                            </div>
                        </Section>

                        {/* 3. Docentes */}
                        <Section id="docentes" title="3. Gestión de Docentes" icon={<Briefcase />}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                                    <h3 className="font-bold text-slate-800 mb-2">Creación de Perfiles</h3>
                                    <p className="text-sm text-slate-600">
                                        Registra nuevos docentes ingresando sus datos personales. El sistema generará automáticamente sus credenciales de acceso iniciales.
                                    </p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                                    <h3 className="font-bold text-slate-800 mb-2">Reestablecer Acceso</h3>
                                    <p className="text-sm text-slate-600">
                                        Como directivo, puedes reestablecer la contraseña de un docente si este la ha olvidado, garantizando que nunca pierdan acceso al sistema.
                                    </p>
                                </div>
                            </div>
                        </Section>

                        {/* 4. Asignaturas */}
                        <Section id="asignaturas" title="4. Asignaturas y Áreas" icon={<Book />}>
                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                                <p className="text-slate-600 mb-6">
                                    Configura el plan de estudios de la institución. Crea las asignaturas que se dictarán en cada grado (Ej: Matemáticas, Ciencias, Inglés).
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <Badge>Matemáticas</Badge>
                                    <Badge>Lenguaje</Badge>
                                    <Badge>Ciencias Nat.</Badge>
                                    <Badge>Sociales</Badge>
                                    <Badge>Inglés</Badge>
                                    <Badge>Ética</Badge>
                                    <Badge className="bg-violet-100 text-violet-700 border-violet-200">+ Agregar Nueva</Badge>
                                </div>
                            </div>
                        </Section>

                        {/* 5. Carga Académica */}
                        <Section id="carga-academica" title="5. Asignación de Carga Académica" icon={<LayoutDashboard />}>
                            <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl overflow-hidden relative">
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold mb-4">El corazón del sistema</h3>
                                    <p className="text-violet-100 mb-6 leading-relaxed max-w-xl">
                                        La carga académica conecta tres elementos clave: <strong>Quién</strong> enseña (Docente), <strong>Qué</strong> enseña (Asignatura) y <strong>A quién</strong> enseña (Curso).
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 items-center bg-white/10 p-4 rounded-xl backdrop-blur-md border border-white/20">
                                        <div className="text-center">
                                            <div className="font-bold text-sm text-violet-200 uppercase tracking-widest text-[10px]">Docente</div>
                                            <div className="font-medium">Juan Pérez</div>
                                        </div>
                                        <div className="h-px w-8 bg-white/30 sm:hidden"></div>
                                        <div className="h-8 w-px bg-white/30 hidden sm:block"></div>
                                        <div className="text-center">
                                            <div className="font-bold text-sm text-violet-200 uppercase tracking-widest text-[10px]">Asignatura</div>
                                            <div className="font-medium">Matemáticas</div>
                                        </div>
                                        <div className="h-px w-8 bg-white/30 sm:hidden"></div>
                                        <div className="h-8 w-px bg-white/30 hidden sm:block"></div>
                                        <div className="text-center">
                                            <div className="font-bold text-sm text-violet-200 uppercase tracking-widest text-[10px]">Curso</div>
                                            <div className="font-medium">Grado 5°</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Section>

                        {/* 6. Años y Periodos */}
                        <Section id="anos-periodos" title="6. Configuración de Años y Periodos" icon={<Settings />}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-violet-200 transition-colors">
                                    <div className="p-2 bg-amber-100 text-amber-600 rounded-lg inline-flex mb-3">
                                        <School size={20} />
                                    </div>
                                    <h3 className="font-bold text-slate-800 mb-2">Gestión de Años</h3>
                                    <p className="text-sm text-slate-600">
                                        Crea nuevos años lectivos sin perder el histórico. Cambia entre años con un solo clic desde el menú superior.
                                    </p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-violet-200 transition-colors">
                                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg inline-flex mb-3">
                                        <Lock size={20} />
                                    </div>
                                    <h3 className="font-bold text-slate-800 mb-2">Periodos Dinámicos</h3>
                                    <p className="text-sm text-slate-600">
                                        ¿Necesitas un 4° periodo? Agrégalo fácilmente. Bloquea periodos finalizados para congelar las notas.
                                    </p>
                                </div>
                            </div>
                        </Section>

                        {/* 7. Migración */}
                        <Section id="migracion" title="7. Migración de Datos" icon={<Database />}>
                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex items-start gap-4">
                                <div className="flex-grow">
                                    <p className="text-slate-600 mb-4">
                                        No pierdas tiempo matriculando estudiantes nuevamente. Usa el asistente de migración para promover estudiantes al siguiente año.
                                    </p>
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 font-mono text-xs text-slate-600 flex items-center gap-2">
                                        <span>Grado 4° (2024)</span>
                                        <span className="text-violet-500">➜</span>
                                        <span>Grado 5° (2025)</span>
                                    </div>
                                </div>
                            </div>
                        </Section>

                        {/* 8. Gestión Interactiva - Docentes */}
                        <Section id="notas" title="8. Gestión de Notas (Docentes)" icon={<Calculator />}>
                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-l-4 border-l-emerald-500">
                                    <h3 className="font-bold text-slate-800 mb-2">Notas Numéricas (1° a 11°)</h3>
                                    <p className="text-sm text-slate-600">
                                        Interfaz tipo hoja de cálculo. Ingresa calificaciones de 1.0 a 5.0. El sistema calcula promedios en tiempo real.
                                    </p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-l-4 border-l-sky-500">
                                    <h3 className="font-bold text-slate-800 mb-2">Notas Cualitativas (Preescolar)</h3>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded" title="Superior">S (Superior)</span>
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded" title="Logro Alcanzado Superior">LAS (Alto Sup.)</span>
                                        <span className="px-2 py-1 bg-cyan-100 text-cyan-700 text-[10px] font-bold rounded" title="Logro Alcanzado Alto">LAA (Alto)</span>
                                        <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded" title="Logro Alcanzado">LA (Alcanzado)</span>
                                        <span className="px-2 py-1 bg-rose-100 text-rose-700 text-[10px] font-bold rounded" title="En Proceso">EP (En Proceso)</span>
                                    </div>
                                    <p className="text-sm text-slate-600">
                                        Selecciona conceptos desde un menú desplegable. Ideal para modelos de evaluación formativa.
                                    </p>
                                </div>
                            </div>
                        </Section>

                    </div>
                </div>
            </div>
        </div>
    );
}

function NavItem({ href, icon, label }) {
    return (
        <a
            href={href}
            className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:text-violet-600 hover:bg-violet-50 rounded-lg transition-all group"
        >
            <span className="text-slate-400 group-hover:text-violet-500 transition-colors">{icon}</span>
            <span className="text-sm font-medium">{label}</span>
        </a>
    );
}

function Section({ id, title, icon, children }) {
    return (
        <section id={id} className="scroll-mt-32">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-white shadow-sm border border-slate-100 text-violet-600 rounded-xl">
                    {React.cloneElement(icon, { size: 24 })}
                </div>
                <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
            </div>
            {children}
        </section>
    );
}

function StepCard({ number, title, description }) {
    return (
        <div className="flex gap-4 p-4 hover:bg-white hover:shadow-sm rounded-xl transition-all duration-300 border border-transparent hover:border-slate-100">
            <div className="flex-shrink-0 w-10 h-10 bg-violet-100 text-violet-700 rounded-full flex items-center justify-center font-bold font-mono">
                {number}
            </div>
            <div>
                <h4 className="font-bold text-slate-800 mb-1">{title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
            </div>
        </div>
    );
}

function Badge({ children, className = "bg-slate-100 text-slate-600 border border-slate-200" }) {
    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${className}`}>
            {children}
        </span>
    );
}
