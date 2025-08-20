import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  UserPlus, 
  Filter, 
  GitBranch, 
  Users, 
  Scale, 
  CheckCircle, 
  ArrowDown,
  ArrowRight,
  Phone,
  Calendar,
  FileText,
  UserCheck,
  DollarSign,
  Building2,
  MapPin,
  Clock,
  AlertCircle,
  CheckSquare,
  User,
  Briefcase,
  FileCheck,
  Target,
  Mail,
  Globe,
  Save,
  Eye,
  ChevronRight,
  Play
} from "lucide-react";

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'phone' | 'select' | 'textarea';
  required: boolean;
  placeholder: string;
  options?: string[];
  defaultValue: string;
}

interface ProcessStage {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  borderColor: string;
  fields: FormField[];
  isDecisionPoint?: boolean;
  branches?: { id: string; title: string; color: string }[];
}

export function LeadPipeline() {
  const [activeStage, setActiveStage] = useState('recoleccion-inicial');
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const processStages: ProcessStage[] = [
    {
      id: 'recoleccion-inicial',
      step: 1,
      title: 'Recolección de Datos Inicial',
      description: 'Información básica de contacto y motivo de consulta',
      icon: UserPlus,
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-300',
      fields: [
        {
          id: 'nombre_completo',
          label: 'Nombre Completo',
          type: 'text',
          required: true,
          placeholder: 'Ingrese nombre y apellidos completos',
          defaultValue: 'No tiene'
        },
        {
          id: 'telefono_principal',
          label: 'Teléfono Principal',
          type: 'phone',
          required: true,
          placeholder: '(305) 555-0123',
          defaultValue: 'No tiene'
        },
        {
          id: 'telefono_alternativo',
          label: 'Teléfono Alternativo',
          type: 'phone',
          required: false,
          placeholder: '(305) 555-0124',
          defaultValue: 'No tiene'
        },
        {
          id: 'email',
          label: 'Correo Electrónico',
          type: 'email',
          required: true,
          placeholder: 'cliente@email.com',
          defaultValue: 'No tiene'
        },
        {
          id: 'direccion_completa',
          label: 'Dirección Completa',
          type: 'textarea',
          required: true,
          placeholder: 'Calle, número, ciudad, estado, código postal',
          defaultValue: 'No tiene'
        },
        {
          id: 'motivo_consulta',
          label: 'Motivo Principal de la Consulta',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el motivo principal',
          defaultValue: 'No especificado',
          options: [
            'Visa familiar (esposo/a, hijos)',
            'Naturalización/Ciudadanía',
            'Asilo político',
            'TPS (Estatus de Protección Temporal)',
            'VAWA (Ley de Violencia contra la Mujer)',
            'Defensa contra deportación',
            'Bancarrota personal',
            'Defensa de deudas/cobros',
            'Ejecución hipotecaria',
            'Disputas contractuales',
            'Otros asuntos civiles'
          ]
        },
        {
          id: 'urgencia_caso',
          label: 'Nivel de Urgencia del Caso',
          type: 'select',
          required: true,
          placeholder: 'Seleccione nivel de urgencia',
          defaultValue: 'Normal',
          options: [
            'Emergencia (detención, deportación inmediata)',
            'Urgente (fechas límite próximas)',
            'Normal (consulta preventiva)',
            'Informativa (solo quiere información)'
          ]
        },
        {
          id: 'fuente_lead',
          label: 'Fuente del Lead',
          type: 'select',
          required: true,
          placeholder: 'Seleccione la fuente del lead',
          defaultValue: 'No especificado',
          options: [
            '99.5 FM La Familia',
            'Brochure BK (Orlando)',
            'Brochure IMM (Miami)',
            'Brochure IMM (Orlando)', 
            'Brochure IMM (Osceola)',
            'Carlos Calvo Show',
            'Casa Venezuela',
            'Consulado de Mexico',
            'Current Client',
            'Facebook',
            'Former Client',
            'Fresco y Mas',
            'Google Ads Extension (Miami)',
            'Google My Business (Miami)',
            'Google My Business (Orlando)',
            'Google Organic',
            'Local Service Ads - Immigration',
            'Local Service Ads (IMM)',
            'MACA Show (Miami TV)',
            'Meta Ads',
            'Michael Areizaga',
            'NOLO',
            'Referral',
            'Unassigned',
            'Walk In',
            'Website',
            'WhatsApp - The Santos Law Offices, P.A.'
          ]
        },
        {
          id: 'idioma_preferido',
          label: 'Idioma Preferido',
          type: 'select',
          required: true,
          placeholder: 'Seleccione idioma preferido',
          defaultValue: 'Español',
          options: ['Español', 'Inglés', 'Ambos']
        },
        {
          id: 'agente_encargado',
          label: 'Agente Encargado del Caso',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el agente intake responsable',
          defaultValue: 'No asignado',
          options: [
            'Christina Perez',
            'Dalyla Santos', 
            'Michael Areizaga',
            'Gonzalo Cahuata',
            'Mateo Merchancano',
            'Edward Huggins',
            'Por asignar'
          ]
        }
      ]
    },
    {
      id: 'clasificacion-detallada',
      step: 2,
      title: 'Clasificación Detallada del Caso',
      description: 'Análisis profundo para determinar complejidad y ruta',
      icon: Filter,
      color: 'text-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-300',
      fields: [
        {
          id: 'historial_legal_previo',
          label: 'Historial Legal Previo',
          type: 'textarea',
          required: true,
          placeholder: 'Describa cualquier historial legal anterior (casos previos, deportaciones, etc.)',
          defaultValue: 'No tiene'
        },
        {
          id: 'documentos_poseidos',
          label: 'Documentos que Posee',
          type: 'textarea',
          required: true,
          placeholder: 'Liste todos los documentos relevantes que posee el cliente',
          defaultValue: 'No tiene'
        },
        {
          id: 'complejidad_caso',
          label: 'Nivel de Complejidad del Caso',
          type: 'select',
          required: true,
          placeholder: 'Evalúe la complejidad del caso',
          defaultValue: 'Por evaluar',
          options: [
            'Básico - Caso estándar sin complicaciones',
            'Intermedio - Requiere análisis adicional',
            'Complejo - Múltiples factores complicantes',
            'Muy Complejo - Requiere experiencia especializada'
          ]
        },
        {
          id: 'antecedentes_criminales',
          label: 'Antecedentes Criminales',
          type: 'textarea',
          required: false,
          placeholder: 'Detalles de antecedentes criminales (si los hay)',
          defaultValue: 'No tiene'
        },
        {
          id: 'estatus_migratorio_actual',
          label: 'Estatus Migratorio Actual',
          type: 'text',
          required: true,
          placeholder: 'Describa el estatus migratorio actual',
          defaultValue: 'No especificado'
        },
        {
          id: 'capacidad_pago_estimada',
          label: 'Capacidad de Pago Estimada',
          type: 'select',
          required: true,
          placeholder: 'Evalúe la capacidad de pago',
          defaultValue: 'Por evaluar',
          options: [
            'Puede pagar honorarios completos inmediatamente',
            'Necesita plan de pagos (3-6 meses)',
            'Capacidad limitada (requiere evaluación)',
            'Sin capacidad actual (caso pro bono potencial)'
          ]
        }
      ]
    },
    {
      id: 'decision-ruta',
      step: 3,
      title: 'Decisión de Ruta de Atención',
      description: 'Determinar si va a consulta gratuita o paga',
      icon: GitBranch,
      color: 'text-purple-700',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-300',
      isDecisionPoint: true,
      branches: [
        { id: 'consulta-gratuita', title: 'Consulta Gratuita (Intake Agent)', color: 'text-green-700' },
        { id: 'consulta-paga', title: 'Consulta Paga (Abogado)', color: 'text-red-700' }
      ],
      fields: [
        {
          id: 'ruta_seleccionada',
          label: 'Ruta de Atención Seleccionada',
          type: 'select',
          required: true,
          placeholder: 'Seleccione la ruta apropiada',
          defaultValue: 'Por determinar',
          options: [
            'Consulta Gratuita - Intake Agent',
            'Consulta Paga - Abogado'
          ]
        },
        {
          id: 'justificacion_ruta',
          label: 'Justificación de la Ruta Seleccionada',
          type: 'textarea',
          required: true,
          placeholder: 'Explique por qué se seleccionó esta ruta',
          defaultValue: 'No especificado'
        }
      ]
    },
    {
      id: 'proceso-consulta',
      step: 4,
      title: 'Proceso de Consulta',
      description: 'Agendamiento y seguimiento de consulta',
      icon: Calendar,
      color: 'text-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-300',
      fields: [
        {
          id: 'fecha_consulta',
          label: 'Fecha y Hora de Consulta',
          type: 'text',
          required: true,
          placeholder: 'DD/MM/YYYY HH:MM AM/PM',
          defaultValue: 'No agendado'
        },
        {
          id: 'profesional_asignado',
          label: 'Profesional Asignado',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el profesional asignado',
          defaultValue: 'Por asignar',
          options: [
            'Christina Perez - Intake Agent',
            'Dalyla Santos - Abogado Fundador',
            'Michael Areizaga - Abogado Senior',
            'Por asignar'
          ]
        },
        {
          id: 'costo_consulta',
          label: 'Costo de Consulta',
          type: 'text',
          required: true,
          placeholder: '$0 (gratuita) o $150-$300 (paga)',
          defaultValue: 'Por determinar'
        },
        {
          id: 'documentos_solicitados',
          label: 'Documentos Solicitados al Cliente',
          type: 'textarea',
          required: false,
          placeholder: 'Liste los documentos específicos solicitados',
          defaultValue: 'No aplica'
        },
        {
          id: 'recordatorios_enviados',
          label: 'Recordatorios Enviados',
          type: 'text',
          required: false,
          placeholder: 'SMS: Sí/No, Email: Sí/No, Llamada: Sí/No',
          defaultValue: 'No enviados'
        }
      ]
    },
    {
      id: 'seguimiento-post-consulta',
      step: 5,
      title: 'Seguimiento Post-Consulta',
      description: 'Resultado y acciones de seguimiento',
      icon: UserCheck,
      color: 'text-indigo-700',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-300',
      fields: [
        {
          id: 'asistencia_consulta',
          label: '¿El Cliente Asistió a la Consulta?',
          type: 'select',
          required: true,
          placeholder: 'Seleccione si asistió o no',
          defaultValue: 'Pendiente',
          options: [
            'Sí - Asistió puntual',
            'Sí - Asistió con retraso',
            'No - No show sin aviso',
            'No - Canceló con aviso',
            'Reagendó para otra fecha'
          ]
        },
        {
          id: 'resultado_consulta',
          label: 'Resultado de la Consulta',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el resultado',
          defaultValue: 'Pendiente',
          options: [
            'Cliente contrató servicios inmediatamente',
            'Cliente necesita tiempo para decidir',
            'Cliente no califica para el servicio',
            'Cliente requiere consulta con abogado',
            'Caso referido a otro abogado',
            'No aplica (no asistió)'
          ]
        },
        {
          id: 'valor_caso_cotizado',
          label: 'Valor del Caso Cotizado',
          type: 'text',
          required: false,
          placeholder: 'Ejemplo: $2,500 - $5,000',
          defaultValue: 'No cotizado'
        },
        {
          id: 'plan_pago_propuesto',
          label: 'Plan de Pago Propuesto',
          type: 'text',
          required: false,
          placeholder: 'Ejemplo: $1,000 inicial + $200 mensuales x 6 meses',
          defaultValue: 'No aplica'
        },
        {
          id: 'proximos_pasos',
          label: 'Próximos Pasos Acordados',
          type: 'textarea',
          required: false,
          placeholder: 'Describa los próximos pasos acordados con el cliente',
          defaultValue: 'No definidos'
        },
        {
          id: 'fecha_seguimiento',
          label: 'Fecha de Próximo Seguimiento',
          type: 'text',
          required: false,
          placeholder: 'DD/MM/YYYY',
          defaultValue: 'No programado'
        }
      ]
    },
    {
      id: 'finalizacion-proceso',
      step: 6,
      title: 'Finalización y Archivo',
      description: 'Estado final y calificación del lead',
      icon: CheckCircle,
      color: 'text-green-800',
      bgColor: 'bg-green-100',
      borderColor: 'border-green-400',
      fields: [
        {
          id: 'estado_final_lead',
          label: 'Estado Final del Lead',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el estado final',
          defaultValue: 'En proceso',
          options: [
            'CONVERTIDO - Cliente activo',
            'EN PROCESO - Pendiente documentos/decisión',
            'PERDIDO - No contrató servicios',
            'NO CALIFICADO - No aplica para servicios',
            'REFERIDO - Enviado a otro profesional'
          ]
        },
        {
          id: 'razon_no_conversion',
          label: 'Razón de No Conversión (si aplica)',
          type: 'select',
          required: false,
          placeholder: 'Seleccione la razón si no convirtió',
          defaultValue: 'No aplica',
          options: [
            'Precio muy alto',
            'Quiere pensarlo más',
            'Decidió no proceder legalmente',
            'Encontró otro abogado',
            'No tenía documentos necesarios',
            'Caso no viable legalmente',
            'No aplica (sí convirtió)'
          ]
        },
        {
          id: 'calificacion_lead',
          label: 'Calificación Final del Lead',
          type: 'select',
          required: true,
          placeholder: 'Califique la calidad del lead',
          defaultValue: 'Por calificar',
          options: [
            'A+ Excelente - Información completa, convirtió',
            'A Muy Bueno - Información completa, no convirtió',
            'B Bueno - Información mayormente completa',
            'C Regular - Información parcial',
            'D Pobre - Información insuficiente'
          ]
        },
        {
          id: 'notas_finales',
          label: 'Notas Finales del Caso',
          type: 'textarea',
          required: false,
          placeholder: 'Observaciones finales importantes sobre este lead',
          defaultValue: 'Sin observaciones'
        },
        {
          id: 'responsable_cierre',
          label: 'Responsable del Cierre',
          type: 'text',
          required: true,
          placeholder: 'Nombre del intake que procesó el lead',
          defaultValue: 'No especificado'
        }
      ]
    }
  ];

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData({
      ...formData,
      [fieldId]: value || 'No tiene'
    });
  };

  const renderField = (field: FormField) => {
    const value = formData[field.id] || '';

    return (
      <div key={field.id} className="space-y-2">
        <label className="block text-sm font-semibold text-[var(--legal-navy)]">
          {field.label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </label>

        {field.type === 'select' && field.options ? (
          <select
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)] focus:border-[var(--legal-gold)] bg-white shadow-sm transition-all duration-200"
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          >
            <option value="">{field.placeholder}</option>
            {field.options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ) : field.type === 'textarea' ? (
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)] focus:border-[var(--legal-gold)] shadow-sm transition-all duration-200"
            placeholder={field.placeholder}
            rows={3}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          />
        ) : (
          <input
            type={field.type}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)] focus:border-[var(--legal-gold)] shadow-sm transition-all duration-200"
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          />
        )}
        
        <div className="text-xs text-gray-500">
          Por defecto: "{field.defaultValue}"
        </div>
      </div>
    );
  };

  const currentStage = processStages.find(stage => stage.id === activeStage) || processStages[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--legal-navy)] to-[var(--legal-blue)] rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <FileCheck size={32} />
              Sistema de Registro Estructurado de Leads
            </h2>
            <p className="text-blue-100 text-lg">
              Proceso interactivo paso a paso para intakes - Información completa garantizada
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg text-[var(--legal-gold)] font-bold">Paso {currentStage.step} de 6</div>
            <div className="text-sm text-blue-200">Santos Law PA</div>
          </div>
        </div>
      </div>

      {/* Process Flow Visual */}
      <Card className="legal-card overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50 border-b">
          <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
            <Play size={20} />
            Flujo del Proceso Completo
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {processStages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = stage.id === activeStage;
              const isCompleted = processStages.findIndex(s => s.id === activeStage) > index;

              return (
                <div key={stage.id} className="flex items-center">
                  {/* Stage Circle */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
                        isActive 
                          ? `${stage.bgColor} ${stage.borderColor} border-2 shadow-lg` 
                          : isCompleted
                            ? 'bg-green-100 border-2 border-green-300'
                            : 'bg-gray-100 border-2 border-gray-300 hover:bg-gray-200'
                      }`}
                      onClick={() => setActiveStage(stage.id)}
                    >
                      <Icon 
                        size={20} 
                        className={
                          isActive 
                            ? stage.color 
                            : isCompleted 
                              ? 'text-green-600' 
                              : 'text-gray-500'
                        } 
                      />
                    </div>
                    <div className="mt-2 text-center max-w-20">
                      <div className={`text-xs font-medium ${isActive ? stage.color : isCompleted ? 'text-green-600' : 'text-gray-500'}`}>
                        Paso {stage.step}
                      </div>
                      <div className="text-xs text-gray-600 leading-tight">
                        {stage.title.split(' ').slice(0, 2).join(' ')}
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  {index < processStages.length - 1 && (
                    <ChevronRight size={20} className="text-gray-400 mx-2" />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Active Stage Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stage Info Panel */}
        <Card className="legal-card">
          <CardHeader className={`${currentStage.bgColor} ${currentStage.borderColor} border-b-2`}>
            <CardTitle className={`flex items-center gap-3 ${currentStage.color}`}>
              <currentStage.icon size={24} />
              <div>
                <div className="text-lg font-bold">{currentStage.title}</div>
                <div className="text-sm font-normal text-gray-600">{currentStage.description}</div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {currentStage.isDecisionPoint ? (
              <div className="space-y-3">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <h4 className="font-semibold text-yellow-800 mb-1">Punto de Decisión</h4>
                  <p className="text-sm text-yellow-700">
                    Evalúe toda la información recopilada para determinar la ruta más apropiada.
                  </p>
                </div>
                {currentStage.branches?.map(branch => (
                  <div key={branch.id} className="border border-gray-200 rounded-lg p-3">
                    <h5 className={`font-medium ${branch.color} mb-1`}>{branch.title}</h5>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h4 className="font-semibold text-blue-800 mb-1">Instrucciones</h4>
                  <p className="text-sm text-blue-700">
                    Complete todos los campos obligatorios. Si no tiene información, dejará el valor por defecto "No tiene".
                  </p>
                </div>
                <div className="text-sm text-gray-600">
                  <strong>Campos requeridos:</strong> {currentStage.fields.filter(f => f.required).length} de {currentStage.fields.length}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Panel */}
        <div className="lg:col-span-2">
          <Card className="legal-card">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
                <FileText size={20} />
                Formulario de Registro - {currentStage.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {currentStage.fields.map(renderField)}
              </div>

              <div className="flex gap-4 pt-8 border-t">
                <Button 
                  className="flex-1 bg-[var(--legal-navy)] hover:bg-[var(--legal-blue)] text-white font-medium py-3"
                  onClick={() => {
                    // Auto-fill empty fields with default values
                    const updatedData = { ...formData };
                    currentStage.fields.forEach(field => {
                      if (!updatedData[field.id] || updatedData[field.id].trim() === '') {
                        updatedData[field.id] = field.defaultValue;
                      }
                    });
                    setFormData(updatedData);
                    
                    // Move to next stage
                    const nextStageIndex = processStages.findIndex(s => s.id === activeStage) + 1;
                    if (nextStageIndex < processStages.length) {
                      setActiveStage(processStages[nextStageIndex].id);
                    }
                  }}
                >
                  <Save size={18} className="mr-2" />
                  Guardar y Continuar
                </Button>
                <Button 
                  variant="outline" 
                  className="border-[var(--legal-gold)] text-[var(--legal-navy)] hover:bg-[var(--legal-gold)]/10 py-3"
                >
                  <Eye size={18} className="mr-2" />
                  Vista Previa
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Progress Summary */}
      <Card className="legal-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
            <Target size={20} />
            Resumen de Progreso
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {processStages.map((stage) => {
              const completedFields = stage.fields.filter(field => 
                formData[field.id] && formData[field.id].trim() !== ''
              ).length;
              const totalFields = stage.fields.length;
              const percentage = totalFields > 0 ? (completedFields / totalFields) * 100 : 0;

              return (
                <div key={stage.id} className="text-center">
                  <div className={`text-lg font-bold ${stage.color}`}>
                    {Math.round(percentage)}%
                  </div>
                  <div className="text-sm text-gray-600">
                    Paso {stage.step}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className={`${stage.bgColor.replace('bg-', 'bg-').replace('-50', '-500')} h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Final Actions */}
      <div className="flex justify-center gap-4 pt-4">
        <Button className="bg-[var(--legal-gold)] hover:bg-[var(--legal-gold)]/90 text-[var(--legal-navy)] font-bold px-8 py-3">
          <FileCheck size={18} className="mr-2" />
          Generar Excel Completo
        </Button>
        <Button variant="outline" className="border-[var(--legal-navy)] text-[var(--legal-navy)] px-8 py-3">
          <CheckSquare size={18} className="mr-2" />
          Validar Datos
        </Button>
      </div>

      {/* Base de Datos Section */}
      <div className="mt-12 space-y-6">
        <div className="bg-gradient-to-r from-[var(--legal-navy)] to-[var(--legal-blue)] rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Building2 size={32} />
                Base de Datos de Leads
              </h2>
              <p className="text-blue-100 text-lg">
                Vista completa de todos los leads, estados y seguimiento en tiempo real
              </p>
            </div>
            <div className="text-right">
              <div className="text-lg text-[var(--legal-gold)] font-bold">127 Leads Activos</div>
              <div className="text-sm text-blue-200">Actualizado en vivo</div>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <Card className="legal-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
              <Filter size={20} />
              Filtros de Búsqueda
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)]">
                  <option value="">Todos los estados</option>
                  <option value="recoleccion">En Recolección</option>
                  <option value="clasificacion">En Clasificación</option>
                  <option value="consulta">Consulta Agendada</option>
                  <option value="seguimiento">En Seguimiento</option>
                  <option value="convertido">Convertido</option>
                  <option value="perdido">Perdido</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Agente</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)]">
                  <option value="">Todos los agentes</option>
                  <option value="christina">Christina Perez</option>
                  <option value="dalyla">Dalyla Santos</option>
                  <option value="michael">Michael Areizaga</option>
                  <option value="gonzalo">Gonzalo Cahuata</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fuente</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)]">
                  <option value="">Todas las fuentes</option>
                  <option value="google">Google Ads</option>
                  <option value="meta">Meta Ads</option>
                  <option value="referral">Referidos</option>
                  <option value="radio">Radio/TV</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Período</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)]">
                  <option value="today">Hoy</option>
                  <option value="week">Esta semana</option>
                  <option value="month">Este mes</option>
                  <option value="all">Todos</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leads Database Table */}
        <Card className="legal-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-[var(--legal-navy)]">
              <div className="flex items-center gap-2">
                <User size={20} />
                Registro de Leads
              </div>
              <Button className="bg-[var(--legal-navy)] hover:bg-[var(--legal-blue)] text-white">
                <UserPlus size={16} className="mr-2" />
                Nuevo Lead
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agente</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fuente</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progreso</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Update</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {/* Sample Lead Rows */}
                  {[
                    {
                      id: 1,
                      nombre: 'María González López',
                      telefono: '(305) 555-0123',
                      agente: 'Christina Perez',
                      fuente: 'Google Ads Extension (Miami)',
                      estado: 'consulta',
                      estadoColor: 'bg-blue-100 text-blue-800',
                      progreso: 67,
                      motivoConsulta: 'Naturalización/Ciudadanía',
                      ultimoUpdate: '2 horas',
                      urgencia: 'Normal'
                    },
                    {
                      id: 2,
                      nombre: 'Carlos Ruiz Martinez',
                      telefono: '(786) 555-0456',
                      agente: 'Michael Areizaga',
                      fuente: 'Meta Ads',
                      estado: 'seguimiento',
                      estadoColor: 'bg-yellow-100 text-yellow-800',
                      progreso: 83,
                      motivoConsulta: 'Defensa contra deportación',
                      ultimoUpdate: '1 día',
                      urgencia: 'Urgente'
                    },
                    {
                      id: 3,
                      nombre: 'Ana Patricia Morales',
                      telefono: '(954) 555-0789',
                      agente: 'Gonzalo Cahuata',
                      fuente: 'Referral',
                      estado: 'convertido',
                      estadoColor: 'bg-green-100 text-green-800',
                      progreso: 100,
                      motivoConsulta: 'Visa familiar (esposo/a, hijos)',
                      ultimoUpdate: '3 días',
                      urgencia: 'Normal'
                    },
                    {
                      id: 4,
                      nombre: 'Roberto Silva Hernandez',
                      telefono: '(305) 555-0321',
                      agente: 'Christina Perez',
                      fuente: 'Carlos Calvo Show',
                      estado: 'clasificacion',
                      estadoColor: 'bg-orange-100 text-orange-800',
                      progreso: 33,
                      motivoConsulta: 'Bancarrota personal',
                      ultimoUpdate: '4 horas',
                      urgencia: 'Normal'
                    },
                    {
                      id: 5,
                      nombre: 'Elena Rodriguez Castro',
                      telefono: '(786) 555-0654',
                      agente: 'Dalyla Santos',
                      fuente: 'Walk In',
                      estado: 'perdido',
                      estadoColor: 'bg-red-100 text-red-800',
                      progreso: 50,
                      motivoConsulta: 'TPS (Estatus de Protección Temporal)',
                      ultimoUpdate: '1 semana',
                      urgencia: 'Informativa'
                    }
                  ].map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{lead.nombre}</div>
                          <div className="text-sm text-gray-500">{lead.telefono}</div>
                          <div className="text-xs text-gray-400">{lead.motivoConsulta}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900">{lead.agente}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900 max-w-32 truncate" title={lead.fuente}>
                          {lead.fuente}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge className={`${lead.estadoColor} capitalize`}>
                          {lead.estado}
                        </Badge>
                        {lead.urgencia === 'Urgente' && (
                          <div className="flex items-center mt-1">
                            <AlertCircle size={12} className="text-red-500 mr-1" />
                            <span className="text-xs text-red-600">Urgente</span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center">
                          <div className="text-sm text-gray-900 mr-2">{lead.progreso}%</div>
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[var(--legal-gold)] h-2 rounded-full" 
                              style={{ width: `${lead.progreso}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-500">Hace {lead.ultimoUpdate}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-xs">
                            <Eye size={12} className="mr-1" />
                            Ver
                          </Button>
                          <Button size="sm" variant="outline" className="text-xs">
                            <FileText size={12} className="mr-1" />
                            Editar
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="legal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Leads</p>
                  <p className="text-2xl font-bold text-[var(--legal-navy)]">127</p>
                </div>
                <UserPlus size={24} className="text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="legal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Convertidos</p>
                  <p className="text-2xl font-bold text-green-600">43</p>
                </div>
                <CheckCircle size={24} className="text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="legal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">En Proceso</p>
                  <p className="text-2xl font-bold text-yellow-600">71</p>
                </div>
                <Clock size={24} className="text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="legal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Tasa Conversión</p>
                  <p className="text-2xl font-bold text-[var(--legal-gold)]">33.9%</p>
                </div>
                <Target size={24} className="text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}