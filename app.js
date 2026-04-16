/* ============================================================
   BANDULA — Sistema Multimodular de Gestão
   app.js — Lógica Principal da Aplicação
   Versão: 1.0.0
   ============================================================ */

'use strict';

/* ============================================================
   1. MOTOR DE METADADOS — CONFIGURAÇÕES DE MÓDULOS
   ============================================================ */
const MODULES_CONFIG = {

  hospitalar: {
    id: 'hospitalar',
    nome: 'Hospitalar',
    icone: 'hospital',
    desc: 'Gestão hospitalar completa',
    tema: 'hospitalar',
    badge: 'Saúde',
    labels: { entidade_principal: 'Paciente', acao_principal: 'Nova Consulta', entidades: 'Pacientes', plural: 'consultas' },
    api_endpoint: '/api/v1/hospital',
    kpis: [
      { id: 'internados',   label: 'Pacientes Internados', valor: 148,  icone: 'bed-kpi',  cor: '#00B894', trend: '+12%', tipo: 'up' },
      { id: 'consultas',    label: 'Consultas do Dia',     valor: 87,   icone: 'clipboard-kpi',  cor: '#3498DB', trend: '+5%',  tipo: 'up' },
      { id: 'plantao',      label: 'Médicos de Plantão',   valor: 24,   icone: 'doctor', cor: '#9B59B6', trend: '0%',   tipo: '' },
      { id: 'urgencia',     label: 'Urgências Ativas',     valor: 31,   icone: 'siren',  cor: '#E74C3C', trend: '+3%',  tipo: 'up' },
      { id: 'cirurgias',    label: 'Cirurgias Hoje',       valor: 12,   icone: 'microscope',  cor: '#F39C12', trend: '-2%',  tipo: 'down' },
      { id: 'alta',         label: 'Altas do Dia',         valor: 19,   icone: 'check-kpi',  cor: '#00B894', trend: '+8%',  tipo: 'up' },
    ],
    sidebar: [
      {
        grupo: 'Assistencial',
        itens: [
          { id: 'dashboard',     label: 'Dashboard',         icone: 'grid',    rota: 'dashboard' },
          { id: 'pacientes',     label: 'Pacientes',         icone: 'users',   rota: 'pacientes',   badge: '148' },
          { id: 'consultas',     label: 'Consultas Externas',icone: 'calendar',rota: 'consultas' },
          { id: 'internamento',  label: 'Internamento',      icone: 'bed',     rota: 'internamento', badge: '87' },
          { id: 'urgencia',      label: 'Urgência',          icone: 'alert',   rota: 'urgencia',
            sub: [
              { id: 'triagem',      label: 'Triagem',      rota: 'triagem' },
              { id: 'reanimacao',   label: 'Reanimação',   rota: 'reanimacao' },
              { id: 'observacao',   label: 'Observação',   rota: 'observacao' },
            ]
          },
          { id: 'bloco',         label: 'Bloco Operatório',  icone: 'scissors', rota: 'bloco' },
          { id: 'maternidade',   label: 'Maternidade',       icone: 'heart',    rota: 'maternidade' },
          { id: 'pediatria',     label: 'Pediatria',         icone: 'smile',    rota: 'pediatria' },
        ]
      },
      {
        grupo: 'Programas de Saúde',
        itens: [
          { id: 'pav',   label: 'PAV — Vacinação',     icone: 'shield',  rota: 'pav' },
          { id: 'pf',    label: 'Planeamento Familiar',icone: 'users',   rota: 'pf' },
          { id: 'ctc',   label: 'CTC — VIH',           icone: 'activity',rota: 'ctc' },
          { id: 'sat',   label: 'SAT — Testagem VIH',  icone: 'crosshair',rota: 'sat' },
        ]
      },
      {
        grupo: 'Diagnóstico e Tratamento',
        itens: [
          { id: 'laboratorio',   label: 'Laboratório',       icone: 'flask',    rota: 'laboratorio' },
          { id: 'imagiologia',   label: 'Imagiologia',       icone: 'monitor',  rota: 'imagiologia' },
        ]
      },
      {
        grupo: 'Medicamentos',
        itens: [
          { id: 'farmacia',   label: 'Farmácia',              icone: 'package',  rota: 'farmacia' },
          { id: 'deposito',   label: 'Depósito',              icone: 'archive',  rota: 'deposito' },
        ]
      },
      {
        grupo: 'Gestão',
        itens: [
          { id: 'funcionarios', label: 'Funcionários',        icone: 'briefcase', rota: 'funcionarios' },
          { id: 'facturacao',   label: 'Facturação',          icone: 'dollar',    rota: 'facturacao' },
          { id: 'relatorios',   label: 'Relatórios',          icone: 'bar-chart', rota: 'relatorios' },
          { id: 'configuracoes',label: 'Configurações',       icone: 'settings',  rota: 'configuracoes' },
        ]
      },
    ],
    formularios: {
      pacientes: {
        titulo: 'Registo de Paciente',
        seccoes: [
          {
            titulo: 'Dados Pessoais',
            campos: [
              { id: 'nome_completo',   label: 'Nome Completo',       tipo: 'text',   obrig: true,  icone: 'user',    placeholder: 'Nome completo do paciente' },
              { id: 'data_nasc',       label: 'Data de Nascimento',  tipo: 'date',   obrig: true,  icone: 'calendar' },
              { id: 'genero',          label: 'Género',              tipo: 'select', obrig: true,  icone: 'user',    opcoes: ['Masculino','Feminino','Outro'] },
              { id: 'bi',              label: 'Nº BI / NIF',         tipo: 'text',   obrig: true,  icone: 'credit-card', placeholder: 'Documento de identificação' },
              { id: 'tipo_sangue',     label: 'Tipo Sanguíneo',      tipo: 'select', obrig: false, icone: 'droplet', opcoes: ['A+','A-','B+','B-','AB+','AB-','O+','O-','Desconhecido'] },
              { id: 'nacionalidade',   label: 'Nacionalidade',       tipo: 'text',   obrig: false, icone: 'globe',   placeholder: 'Ex: Angolana' },
            ]
          },
          {
            titulo: 'Contactos',
            campos: [
              { id: 'telefone',        label: 'Telefone',            tipo: 'tel',    obrig: true,  icone: 'phone',   placeholder: '+244 9XX XXX XXX' },
              { id: 'email',           label: 'Email',               tipo: 'email',  obrig: false, icone: 'mail',    placeholder: 'email@exemplo.com' },
              { id: 'morada',          label: 'Morada',              tipo: 'text',   obrig: false, icone: 'map-pin', placeholder: 'Rua, Bairro, Município' },
              { id: 'contacto_emerg',  label: 'Contacto de Emergência',tipo:'text', obrig: true,  icone: 'alert-circle', placeholder: 'Nome e telefone' },
            ]
          },
          {
            titulo: 'Informação Clínica',
            campos: [
              { id: 'alergias',        label: 'Alergias Conhecidas', tipo: 'textarea', obrig: false, icone: 'alert-triangle', placeholder: 'Descreva alergias conhecidas...' },
              { id: 'historico',       label: 'Histórico Médico',    tipo: 'textarea', obrig: false, icone: 'clipboard',      placeholder: 'Doenças crónicas, cirurgias anteriores...' },
              { id: 'plano_saude',     label: 'Plano de Saúde',      tipo: 'text',     obrig: false, icone: 'shield',         placeholder: 'Seguro ou plano de saúde' },
            ]
          }
        ]
      },
      consultas: {
        titulo: 'Registo de Consulta',
        seccoes: [
          {
            titulo: 'Dados da Consulta',
            campos: [
              { id: 'paciente_id',    label: 'Paciente',            tipo: 'search', obrig: true,  icone: 'user',    placeholder: 'Pesquisar paciente...' },
              { id: 'medico',         label: 'Médico Responsável',  tipo: 'select', obrig: true,  icone: 'user',    opcoes: ['Dr. Silva','Dra. Santos','Dr. Costa','Dra. Ferreira'] },
              { id: 'especialidade',  label: 'Especialidade',       tipo: 'select', obrig: true,  icone: 'activity',opcoes: ['Clínica Geral','Pediatria','Ginecologia','Cardiologia','Ortopedia','Neurologia','Dermatologia'] },
              { id: 'data_consulta',  label: 'Data/Hora',           tipo: 'datetime-local', obrig: true, icone: 'clock' },
              { id: 'tipo_consulta',  label: 'Tipo de Consulta',    tipo: 'select', obrig: true,  icone: 'list',    opcoes: ['Primeira Vez','Consulta de Seguimento','Urgência','Pré-operatória','Pós-operatória'] },
            ]
          },
          {
            titulo: 'Avaliação Clínica',
            campos: [
              { id: 'queixa_principal',label: 'Queixa Principal',   tipo: 'textarea', obrig: true,  icone: 'message-square', placeholder: 'Motivo da consulta...' },
              { id: 'tensao',          label: 'Tensão Arterial',    tipo: 'text',     obrig: false, icone: 'activity',       placeholder: 'Ex: 120/80 mmHg' },
              { id: 'temperatura',     label: 'Temperatura (°C)',   tipo: 'number',   obrig: false, icone: 'thermometer',    placeholder: '36.5' },
              { id: 'peso',            label: 'Peso (kg)',          tipo: 'number',   obrig: false, icone: 'loader',         placeholder: '70' },
              { id: 'altura',          label: 'Altura (cm)',        tipo: 'number',   obrig: false, icone: 'move-vertical',  placeholder: '170' },
              { id: 'diagnostico',     label: 'Diagnóstico',        tipo: 'textarea', obrig: true,  icone: 'clipboard',      placeholder: 'CID-10 / Diagnóstico clínico...' },
              { id: 'prescricao',      label: 'Prescrição Médica',  tipo: 'textarea', obrig: false, icone: 'file-text',      placeholder: 'Medicamentos prescritos...' },
              { id: 'observacoes',     label: 'Observações',        tipo: 'textarea', obrig: false, icone: 'edit',           placeholder: 'Observações adicionais...' },
            ]
          }
        ]
      },
      internamento: {
        titulo: 'Registo de Internamento',
        seccoes: [
          {
            titulo: 'Dados do Internamento',
            campos: [
              { id: 'paciente_id',    label: 'Paciente',            tipo: 'search',  obrig: true,  icone: 'user' },
              { id: 'data_entrada',   label: 'Data de Entrada',     tipo: 'datetime-local', obrig: true, icone: 'calendar' },
              { id: 'enfermaria',     label: 'Enfermaria / Ala',    tipo: 'select',  obrig: true,  icone: 'home',   opcoes: ['Medicina Interna','Cirurgia','Pediatria','Maternidade','UTI','Ortopedia','Cardiologia'] },
              { id: 'cama',           label: 'Nº Cama',             tipo: 'text',    obrig: true,  icone: 'hash',   placeholder: 'Ex: A-12' },
              { id: 'medico_resp',    label: 'Médico Responsável',  tipo: 'select',  obrig: true,  icone: 'user',   opcoes: ['Dr. Silva','Dra. Santos','Dr. Costa'] },
              { id: 'motivo',         label: 'Motivo de Internamento',tipo:'textarea',obrig: true, icone: 'clipboard', placeholder: 'Diagnóstico e motivo de internamento...' },
              { id: 'nivel_urgencia', label: 'Nível de Urgência',   tipo: 'select',  obrig: true,  icone: 'alert',  opcoes: ['Crítico','Urgente','Semi-urgente','Normal'] },
            ]
          }
        ]
      },
      urgencia: {
        titulo: 'Triagem de Urgência',
        seccoes: [
          {
            titulo: 'Identificação',
            campos: [
              { id: 'paciente_nome',  label: 'Nome do Paciente',    tipo: 'text',    obrig: true,  icone: 'user',   placeholder: 'Nome completo' },
              { id: 'idade',          label: 'Idade',               tipo: 'number',  obrig: true,  icone: 'hash',   placeholder: 'Anos' },
              { id: 'hora_chegada',   label: 'Hora de Chegada',     tipo: 'datetime-local', obrig: true, icone: 'clock' },
            ]
          },
          {
            titulo: 'Triagem de Manchester',
            campos: [
              { id: 'cor_triagem',    label: 'Cor de Triagem',      tipo: 'select',  obrig: true,  icone: 'circle', opcoes: ['Vermelho — Emergência','Laranja — Muito Urgente','Amarelo — Urgente','Verde — Pouco Urgente','Azul — Não Urgente'] },
              { id: 'queixa',         label: 'Queixa Principal',    tipo: 'textarea',obrig: true,  icone: 'message-square', placeholder: 'Sintomas descritos pelo paciente...' },
              { id: 'sat_o2',         label: 'Saturação O₂ (%)',    tipo: 'number',  obrig: false, icone: 'wind',   placeholder: '98' },
              { id: 'freq_cardiaca',  label: 'Freq. Cardíaca (bpm)',tipo: 'number',  obrig: false, icone: 'activity',placeholder: '80' },
              { id: 'tensao',         label: 'Tensão Arterial',     tipo: 'text',    obrig: false, icone: 'activity',placeholder: '120/80' },
              { id: 'temperatura',    label: 'Temperatura (°C)',    tipo: 'number',  obrig: false, icone: 'thermometer', placeholder: '36.5' },
              { id: 'enfermeiro',     label: 'Enfermeiro Triador',  tipo: 'text',    obrig: true,  icone: 'user',   placeholder: 'Nome do enfermeiro' },
            ]
          }
        ]
      },
      farmacia: {
        titulo: 'Dispensa de Medicamentos',
        seccoes: [
          {
            titulo: 'Dados da Dispensa',
            campos: [
              { id: 'paciente_id',   label: 'Paciente',             tipo: 'search',  obrig: true,  icone: 'user' },
              { id: 'prescricao_id', label: 'Nº Prescrição',        tipo: 'text',    obrig: true,  icone: 'file-text', placeholder: 'Código da prescrição' },
              { id: 'medicamento',   label: 'Medicamento',          tipo: 'text',    obrig: true,  icone: 'package',   placeholder: 'Nome do medicamento' },
              { id: 'dosagem',       label: 'Dosagem',              tipo: 'text',    obrig: true,  icone: 'droplet',   placeholder: 'Ex: 500mg' },
              { id: 'quantidade',    label: 'Quantidade',           tipo: 'number',  obrig: true,  icone: 'hash',      placeholder: '1' },
              { id: 'farmaceutico',  label: 'Farmacêutico',         tipo: 'text',    obrig: true,  icone: 'user',      placeholder: 'Nome do farmacêutico' },
              { id: 'observacoes',   label: 'Instruções / Observações',tipo:'textarea',obrig:false, icone:'edit',       placeholder: 'Posologia e instruções...' },
            ]
          }
        ]
      },
      pav: {
        titulo: 'Registo de Vacinação (PAV)',
        seccoes: [
          {
            titulo: 'Dados da Vacinação',
            campos: [
              { id: 'crianca_nome',  label: 'Nome da Criança',      tipo: 'text',    obrig: true,  icone: 'user',    placeholder: 'Nome completo' },
              { id: 'data_nasc',     label: 'Data de Nascimento',   tipo: 'date',    obrig: true,  icone: 'calendar' },
              { id: 'mae_nome',      label: 'Nome da Mãe/Responsável',tipo:'text',   obrig: true,  icone: 'users',   placeholder: 'Nome da mãe ou responsável' },
              { id: 'vacina',        label: 'Vacina Administrada',  tipo: 'select',  obrig: true,  icone: 'shield',  opcoes: ['BCG','Hepatite B','DTP','Polio (VOP)','Sarampo','Febre Amarela','Meningocócica','Pneumocócica','Rotavírus'] },
              { id: 'dose',          label: 'Dose',                 tipo: 'select',  obrig: true,  icone: 'hash',    opcoes: ['1ª Dose','2ª Dose','3ª Dose','Reforço','Dose Única'] },
              { id: 'lote',          label: 'Lote da Vacina',       tipo: 'text',    obrig: true,  icone: 'tag',     placeholder: 'Nº do lote' },
              { id: 'profissional',  label: 'Profissional',         tipo: 'text',    obrig: true,  icone: 'user',    placeholder: 'Nome do profissional' },
            ]
          }
        ]
      },
      ctc: {
        titulo: 'Registo CTC — Consulta VIH',
        seccoes: [
          {
            titulo: 'Dados do Doente',
            campos: [
              { id: 'codigo_ctc',    label: 'Código CTC',           tipo: 'text',    obrig: true,  icone: 'hash',   placeholder: 'Código único CTC' },
              { id: 'paciente_id',   label: 'Paciente',             tipo: 'search',  obrig: true,  icone: 'user' },
              { id: 'estadio',       label: 'Estadio OMS',          tipo: 'select',  obrig: true,  icone: 'activity', opcoes: ['Estadio I','Estadio II','Estadio III','Estadio IV'] },
              { id: 'cd4',           label: 'CD4 (cel/mm³)',        tipo: 'number',  obrig: false, icone: 'droplet', placeholder: 'Valor do CD4' },
              { id: 'carga_viral',   label: 'Carga Viral (cópias/mL)',tipo:'text',   obrig: false, icone: 'activity',placeholder: 'Resultado da CV' },
              { id: 'tarv',          label: 'Regime TARV',          tipo: 'text',    obrig: true,  icone: 'package', placeholder: 'Ex: TDF+3TC+EFV' },
              { id: 'data_inicio',   label: 'Data Início TARV',     tipo: 'date',    obrig: true,  icone: 'calendar' },
              { id: 'adesao',        label: 'Avaliação de Adesão',  tipo: 'select',  obrig: true,  icone: 'check-circle', opcoes: ['Boa (>95%)','Regular (85-95%)','Má (<85%)'] },
            ]
          }
        ]
      },
      funcionarios: {
        titulo: 'Registo de Funcionário',
        seccoes: [
          {
            titulo: 'Dados Pessoais',
            campos: [
              { id: 'nome',          label: 'Nome Completo',        tipo: 'text',    obrig: true,  icone: 'user',    placeholder: 'Nome completo' },
              { id: 'data_nasc',     label: 'Data de Nascimento',   tipo: 'date',    obrig: true,  icone: 'calendar' },
              { id: 'genero',        label: 'Género',               tipo: 'select',  obrig: true,  icone: 'user',    opcoes: ['Masculino','Feminino','Outro'] },
              { id: 'bi',            label: 'Nº BI',                tipo: 'text',    obrig: true,  icone: 'credit-card', placeholder: 'Número do BI' },
              { id: 'telefone',      label: 'Telefone',             tipo: 'tel',     obrig: true,  icone: 'phone',   placeholder: '+244 9XX XXX XXX' },
              { id: 'email',         label: 'Email Profissional',   tipo: 'email',   obrig: false, icone: 'mail',    placeholder: 'email@hospital.ao' },
            ]
          },
          {
            titulo: 'Dados Profissionais',
            campos: [
              { id: 'cargo',         label: 'Cargo / Função',       tipo: 'select',  obrig: true,  icone: 'briefcase', opcoes: ['Médico','Enfermeiro','Técnico de Saúde','Administrativo','Auxiliar','Farmacêutico','Laboratorista','Outro'] },
              { id: 'especialidade', label: 'Especialidade',        tipo: 'text',    obrig: false, icone: 'activity',  placeholder: 'Especialidade médica' },
              { id: 'ordem',         label: 'Nº Ordem',             tipo: 'text',    obrig: false, icone: 'award',     placeholder: 'Nº da Ordem profissional' },
              { id: 'departamento',  label: 'Departamento',         tipo: 'select',  obrig: true,  icone: 'home',      opcoes: ['Medicina Interna','Cirurgia','Urgência','Pediatria','Maternidade','Laboratório','Farmácia','Administração','RH'] },
              { id: 'turno',         label: 'Turno',                tipo: 'select',  obrig: true,  icone: 'clock',     opcoes: ['Manhã (7h-14h)','Tarde (14h-21h)','Noite (21h-7h)','Rotativo'] },
              { id: 'data_admissao', label: 'Data de Admissão',     tipo: 'date',    obrig: true,  icone: 'calendar' },
              { id: 'permissao',     label: 'Nível de Permissão',   tipo: 'select',  obrig: true,  icone: 'lock',      opcoes: ['Admin','Médico','Enfermeiro','Administrativo','Somente Leitura'] },
            ]
          }
        ]
      },
      facturacao: {
        titulo: 'Emissão de Factura',
        seccoes: [
          {
            titulo: 'Dados da Factura',
            campos: [
              { id: 'paciente_id',   label: 'Paciente',             tipo: 'search',  obrig: true,  icone: 'user' },
              { id: 'tipo_servico',  label: 'Tipo de Serviço',      tipo: 'select',  obrig: true,  icone: 'list',  opcoes: ['Consulta Externa','Urgência','Internamento','Cirurgia','Exame Laboratorial','Imagiologia','Medicamentos','Outro'] },
              { id: 'descricao',     label: 'Descrição',            tipo: 'textarea',obrig: true,  icone: 'edit',  placeholder: 'Descrição detalhada dos serviços...' },
              { id: 'valor',         label: 'Valor (Kz)',           tipo: 'number',  obrig: true,  icone: 'dollar',placeholder: '0.00' },
              { id: 'forma_pag',     label: 'Forma de Pagamento',   tipo: 'select',  obrig: true,  icone: 'credit-card', opcoes: ['Numerário','Transferência Bancária','TPA','Cheque','Seguro de Saúde','Serviço Nacional de Saúde'] },
              { id: 'estado',        label: 'Estado',               tipo: 'select',  obrig: true,  icone: 'check', opcoes: ['Pendente','Pago','Parcialmente Pago','Anulado'] },
            ]
          }
        ]
      }
    },
    tabelas: {
      pacientes: {
        titulo: 'Lista de Pacientes',
        colunas: [
          { id: 'nome', label: 'Nome Completo' },
          { id: 'idade', label: 'Idade' },
          { id: 'genero', label: 'Género' },
          { id: 'telefone', label: 'Telefone' },
          { id: 'tipo_sangue', label: 'Tipo Sang.' },
          { id: 'ultimo_atend', label: 'Último Atend.' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      consultas: {
        titulo: 'Lista de Consultas',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'data', label: 'Data/Hora' },
          { id: 'medico', label: 'Médico' },
          { id: 'especialidade', label: 'Especialidade' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      internamento: {
        titulo: 'Pacientes Internados',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'cama', label: 'Cama' },
          { id: 'data_entrada', label: 'Entrada' },
          { id: 'diagnostico', label: 'Diagnóstico' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      urgencia: {
        titulo: 'Atendimentos de Urgência',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'hora', label: 'Hora' },
          { id: 'triagem', label: 'Triagem' },
          { id: 'queixa', label: 'Queixa' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      bloco: {
        titulo: 'Cirurgias Agendadas',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'cirurgiao', label: 'Cirurgião' },
          { id: 'tipo', label: 'Tipo' },
          { id: 'data', label: 'Data' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      maternidade: {
        titulo: 'Registos de Maternidade',
        colunas: [
          { id: 'paciente', label: 'Parturiente' },
          { id: 'data_parto', label: 'Data Parto' },
          { id: 'tipo_parto', label: 'Tipo' },
          { id: 'rn_peso', label: 'Peso RN' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      pediatria: {
        titulo: 'Consultas Pediátricas',
        colunas: [
          { id: 'crianca', label: 'Criança' },
          { id: 'idade', label: 'Idade' },
          { id: 'peso', label: 'Peso' },
          { id: 'altura', label: 'Altura' },
          { id: 'data', label: 'Data' },
        ],
        dados_exemplo: []
      },
      pav: {
        titulo: 'Vacinação PAV',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'vacina', label: 'Vacina' },
          { id: 'dose', label: 'Dose' },
          { id: 'data', label: 'Data' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      pf: {
        titulo: 'Planeamento Familiar',
        colunas: [
          { id: 'utente', label: 'Utente' },
          { id: 'metodo', label: 'Método' },
          { id: 'data_inicio', label: 'Início' },
          { id: 'proxima', label: 'Próxima' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      ctc: {
        titulo: 'Pacientes CTC-VIH',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'data_inicio', label: 'Início TARV' },
          { id: 'esquema', label: 'Esquema' },
          { id: 'cv', label: 'Carga Viral' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      sat: {
        titulo: 'Testagem SAT',
        colunas: [
          { id: 'utente', label: 'Utente' },
          { id: 'data', label: 'Data' },
          { id: 'resultado', label: 'Resultado' },
          { id: 'encaminhado', label: 'Encaminhado' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      laboratorio: {
        titulo: 'Pedidos Laboratório',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'exame', label: 'Exame' },
          { id: 'data', label: 'Data' },
          { id: 'prioridade', label: 'Prioridade' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      imagiologia: {
        titulo: 'Pedidos Imagiologia',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'exame', label: 'Exame' },
          { id: 'regiao', label: 'Região' },
          { id: 'data', label: 'Data' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      farmacia: {
        titulo: 'Dispensas Farmácia',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'medicamento', label: 'Medicamento' },
          { id: 'quantidade', label: 'Qtd' },
          { id: 'data', label: 'Data' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      deposito: {
        titulo: 'Movimentos Depósito',
        colunas: [
          { id: 'medicamento', label: 'Medicamento' },
          { id: 'tipo', label: 'Tipo' },
          { id: 'quantidade', label: 'Qtd' },
          { id: 'lote', label: 'Lote' },
          { id: 'data', label: 'Data' },
        ],
        dados_exemplo: []
      },
      funcionarios: {
        titulo: 'Lista de Funcionários',
        colunas: [
          { id: 'nome', label: 'Nome Completo' },
          { id: 'categoria', label: 'Categoria' },
          { id: 'especialidade', label: 'Especialidade' },
          { id: 'contacto', label: 'Contacto' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      },
      facturacao: {
        titulo: 'Facturas Emitidas',
        colunas: [
          { id: 'paciente', label: 'Paciente' },
          { id: 'servico', label: 'Serviço' },
          { id: 'valor', label: 'Valor' },
          { id: 'data', label: 'Data' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: []
      }
    }
  },

  escolar: {
    id: 'escolar', nome: 'Escolar', icone: 'graduation', desc: 'Gestão escolar e académica', tema: 'escolar', badge: 'Educação',
    labels: { entidade_principal: 'Aluno', acao_principal: 'Matricular Aluno', entidades: 'Alunos' },
    api_endpoint: '/api/v1/escola',
    kpis: [
      { id: 'alunos',      label: 'Total de Alunos',    valor: 1240, icone: 'student', cor: '#2980B9', trend: '+8%',  tipo: 'up' },
      { id: 'turmas',      label: 'Turmas Activas',     valor: 42,   icone: 'school',  cor: '#3498DB', trend: '0%',   tipo: '' },
      { id: 'professores', label: 'Professores',        valor: 68,   icone: 'teacher', cor: '#F39C12', trend: '+2%',  tipo: 'up' },
      { id: 'aprovacao',   label: 'Taxa de Aprovação',  valor: '84%', icone: 'check-kpi',  cor: '#2ECC71', trend: '+3%',  tipo: 'up' },
    ],
    sidebar: [
      { grupo: 'Principal', itens: [
        { id: 'dashboard',   label: 'Dashboard',    icone: 'grid',    rota: 'dashboard' },
        { id: 'alunos',      label: 'Alunos',       icone: 'users',   rota: 'alunos', badge: '1240' },
        { id: 'turmas',      label: 'Turmas',       icone: 'home',    rota: 'turmas' },
        { id: 'professores', label: 'Professores',  icone: 'briefcase',rota:'professores' },
        { id: 'disciplinas', label: 'Disciplinas',  icone: 'book',    rota: 'disciplinas' },
        { id: 'notas',       label: 'Notas',        icone: 'bar-chart',rota: 'notas' },
        { id: 'propinas',    label: 'Propinas',     icone: 'dollar',  rota: 'propinas' },
        { id: 'relatorios',  label: 'Relatórios',   icone: 'file-text',rota:'relatorios' },
        { id: 'configuracoes',label:'Configurações',icone:'settings', rota:'configuracoes' },
      ]}
    ],
    formularios: {
      alunos: {
        titulo: 'Matrícula de Aluno',
        seccoes: [
          { titulo: 'Dados Pessoais', campos: [
            { id: 'nome',        label: 'Nome Completo',    tipo: 'text',   obrig: true,  icone: 'user',    placeholder: 'Nome completo do aluno' },
            { id: 'data_nasc',   label: 'Data Nascimento',  tipo: 'date',   obrig: true,  icone: 'calendar' },
            { id: 'genero',      label: 'Género',           tipo: 'select', obrig: true,  icone: 'user',    opcoes: ['Masculino','Feminino','Outro'] },
            { id: 'bi',          label: 'Nº BI',            tipo: 'text',   obrig: true,  icone: 'credit-card', placeholder: 'Número do BI' },
            { id: 'telefone',    label: 'Telefone',         tipo: 'tel',    obrig: true,  icone: 'phone',   placeholder: '+244 9XX XXX XXX' },
          ]},
          { titulo: 'Dados Académicos', campos: [
            { id: 'ano_lectivo', label: 'Ano Lectivo',      tipo: 'select', obrig: true,  icone: 'calendar', opcoes: ['2024/2025','2025/2026','2026/2027'] },
            { id: 'classe',      label: 'Classe',           tipo: 'select', obrig: true,  icone: 'hash',    opcoes: ['1ª Classe','2ª Classe','3ª Classe','4ª Classe','5ª Classe','6ª Classe','7ª Classe','8ª Classe','9ª Classe','10ª Classe','11ª Classe','12ª Classe'] },
            { id: 'turma',       label: 'Turma',            tipo: 'select', obrig: true,  icone: 'home',    opcoes: ['A','B','C','D','E'] },
            { id: 'encarregado', label: 'Encarregado de Educação',tipo:'text',obrig:true, icone:'users',   placeholder:'Nome completo' },
            { id: 'tel_encarr',  label: 'Tel. Encarregado', tipo: 'tel',    obrig: true,  icone: 'phone',   placeholder: '+244 9XX XXX XXX' },
          ]}
        ]
      }
    },
    tabelas: {
      alunos: {
        titulo: 'Lista de Alunos',
        colunas: [
          { id: 'nome', label: 'Nome Completo' },
          { id: 'classe', label: 'Classe' },
          { id: 'turma', label: 'Turma' },
          { id: 'telefone', label: 'Telefone' },
          { id: 'encarregado', label: 'Encarregado' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: [
          { id: '001', nome: 'Pedro Augusto', classe: '11ª Classe', turma: 'A', telefone: '+244 912 111 222', encarregado: 'João Augusto', estado: 'Activo' },
          { id: '002', nome: 'Luísa Mendes', classe: '9ª Classe', turma: 'B', telefone: '+244 923 222 333', encarregado: 'Maria Mendes', estado: 'Activo' },
          { id: '003', nome: 'Ricardo Costa', classe: '12ª Classe', turma: 'A', telefone: '+244 934 333 444', encarregado: 'Ana Costa', estado: 'Activo' },
        ]
      }
    }
  },

  comercial: {
    id: 'comercial', nome: 'Comercial', icone: 'cart', desc: 'Gestão comercial e vendas', tema: 'comercial', badge: 'Negócio',
    labels: { entidade_principal: 'Cliente', acao_principal: 'Nova Venda', entidades: 'Clientes' },
    api_endpoint: '/api/v1/comercial',
    kpis: [
      { id: 'faturamento', label: 'Faturamento Hoje', valor: '124.5k', icone: 'money', cor: '#E67E22', trend: '+18%', tipo: 'up' },
      { id: 'vendas',      label: 'Vendas do Dia',    valor: 87,       icone: 'cart', cor: '#F39C12', trend: '+7%',  tipo: 'up' },
      { id: 'ticket',      label: 'Ticket Médio (Kz)',valor: '14.3k',  icone: 'chart-kpi', cor: '#E67E22', trend: '+2%',  tipo: 'up' },
      { id: 'clientes',    label: 'Clientes Activos', valor: 342,      icone: 'person', cor: '#3498DB', trend: '+12%', tipo: 'up' },
    ],
    sidebar: [
      { grupo: 'Principal', itens: [
        { id: 'dashboard',  label: 'Dashboard',   icone: 'grid',    rota: 'dashboard' },
        { id: 'vendas',     label: 'Vendas',      icone: 'shopping-cart', rota: 'vendas' },
        { id: 'clientes',   label: 'Clientes',    icone: 'users',   rota: 'clientes' },
        { id: 'produtos',   label: 'Produtos',    icone: 'package', rota: 'produtos' },
        { id: 'stock',      label: 'Stock',       icone: 'archive', rota: 'stock' },
        { id: 'financeiro', label: 'Financeiro',  icone: 'dollar',  rota: 'financeiro' },
        { id: 'relatorios', label: 'Relatórios',  icone: 'bar-chart',rota:'relatorios' },
        { id: 'configuracoes',label:'Configurações',icone:'settings',rota:'configuracoes' },
      ]}
    ],
    formularios: {
      clientes: {
        titulo: 'Registo de Cliente',
        seccoes: [
          { titulo: 'Dados do Cliente', campos: [
            { id: 'nome',    label: 'Nome / Empresa',  tipo: 'text',   obrig: true, icone: 'user',    placeholder: 'Nome do cliente ou empresa' },
            { id: 'nif',     label: 'NIF',             tipo: 'text',   obrig: false, icone: 'hash',   placeholder: 'Número de Identificação Fiscal' },
            { id: 'telefone',label: 'Telefone',        tipo: 'tel',    obrig: true,  icone: 'phone',  placeholder: '+244 9XX XXX XXX' },
            { id: 'email',   label: 'Email',           tipo: 'email',  obrig: false, icone: 'mail',   placeholder: 'email@empresa.com' },
            { id: 'morada',  label: 'Morada',          tipo: 'text',   obrig: false, icone: 'map-pin',placeholder: 'Endereço completo' },
            { id: 'limite',  label: 'Limite de Crédito (Kz)',tipo:'number',obrig:false,icone:'dollar', placeholder:'0' },
          ]}
        ]
      }
    },
    tabelas: {
      clientes: {
        titulo: 'Lista de Clientes',
        colunas: [
          { id: 'nome', label: 'Nome / Empresa' },
          { id: 'telefone', label: 'Telefone' },
          { id: 'email', label: 'Email' },
          { id: 'ultima_compra', label: 'Última Compra' },
          { id: 'total_compras', label: 'Total Compras' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: [
          { id: '001', nome: 'Empresa ABC, Lda', telefone: '+244 222 111 222', email: 'geral@abc.co.ao', ultima_compra: '13/04/2026', total_compras: '2.5M Kz', estado: 'VIP' },
          { id: '002', nome: 'João Rodrigues', telefone: '+244 923 333 444', email: 'joao@email.com', ultima_compra: '12/04/2026', total_compras: '450k Kz', estado: 'Activo' },
          { id: '003', nome: 'Maria Luísa Santos', telefone: '+244 934 444 555', email: '', ultima_compra: '10/04/2026', total_compras: '120k Kz', estado: 'Activo' },
        ]
      }
    }
  },

  igrejas: {
    id: 'igrejas', nome: 'Igrejas', icone: 'church', desc: 'Gestão de igrejas e congregações', tema: 'igrejas', badge: 'Religioso',
    labels: { entidade_principal: 'Membro', acao_principal: 'Novo Membro', entidades: 'Membros' },
    api_endpoint: '/api/v1/igrejas',
    kpis: [
      { id: 'membros',     label: 'Total de Membros',   valor: 856,  icone: 'pray', cor: '#8E44AD', trend: '+14%', tipo: 'up' },
      { id: 'celulas',     label: 'Células Activas',    valor: 34,   icone: 'group', cor: '#9B59B6', trend: '+2%',  tipo: 'up' },
      { id: 'dizimos',     label: 'Dízimos (Kz)',       valor: '3.2M',icone: 'money',cor: '#F39C12', trend: '+22%', tipo: 'up' },
      { id: 'eventos',     label: 'Eventos do Mês',     valor: 12,   icone: 'cal-kpi', cor: '#1ABC9C', trend: '+4%',  tipo: 'up' },
    ],
    sidebar: [
      { grupo: 'Principal', itens: [
        { id: 'dashboard',  label: 'Dashboard',    icone: 'grid',    rota: 'dashboard' },
        { id: 'membros',    label: 'Membros',      icone: 'users',   rota: 'membros' },
        { id: 'celulas',    label: 'Células',      icone: 'home',    rota: 'celulas' },
        { id: 'eventos',    label: 'Eventos',      icone: 'calendar',rota: 'eventos' },
        { id: 'financeiro', label: 'Dízimos',      icone: 'dollar',  rota: 'financeiro' },
        { id: 'ministerios',label: 'Ministérios',  icone: 'star',    rota: 'ministerios' },
        { id: 'relatorios', label: 'Relatórios',   icone: 'bar-chart',rota:'relatorios' },
        { id: 'configuracoes',label:'Configurações',icone:'settings', rota:'configuracoes' },
      ]}
    ],
    formularios: {
      membros: {
        titulo: 'Registo de Membro',
        seccoes: [
          { titulo: 'Dados Pessoais', campos: [
            { id: 'nome',       label: 'Nome Completo',    tipo: 'text',   obrig: true,  icone: 'user',    placeholder: 'Nome completo do membro' },
            { id: 'data_nasc',  label: 'Data Nascimento',  tipo: 'date',   obrig: true,  icone: 'calendar' },
            { id: 'telefone',   label: 'Telefone',         tipo: 'tel',    obrig: true,  icone: 'phone',   placeholder: '+244 9XX XXX XXX' },
            { id: 'estado_civil',label:'Estado Civil',     tipo: 'select', obrig: false, icone: 'heart',   opcoes: ['Solteiro(a)','Casado(a)','Divorciado(a)','Viúvo(a)'] },
            { id: 'data_batismo',label:'Data de Batismo',  tipo: 'date',   obrig: false, icone: 'droplet' },
            { id: 'celula',     label: 'Célula / Grupo',   tipo: 'select', obrig: false, icone: 'home',    opcoes: ['Célula Norte','Célula Sul','Célula Centro','Juventude','Senhoras','Homens'] },
            { id: 'ministerio', label: 'Ministério',       tipo: 'select', obrig: false, icone: 'star',    opcoes: ['Louvor','Intercessão','Evangelismo','Ensino','Assistência Social','Jovens','Crianças'] },
          ]}
        ]
      }
    },
    tabelas: {
      membros: {
        titulo: 'Lista de Membros',
        colunas: [
          { id: 'nome', label: 'Nome Completo' },
          { id: 'telefone', label: 'Telefone' },
          { id: 'celula', label: 'Célula' },
          { id: 'ministerio', label: 'Ministério' },
          { id: 'data_batismo', label: 'Batismo' },
          { id: 'estado', label: 'Estado' },
        ],
        dados_exemplo: [
          { id: '001', nome: 'Pedro Luís', telefone: '+244 923 111 222', celula: 'Célula Norte', ministerio: 'Louvor', data_batismo: '12/03/2020', estado: 'Activo' },
          { id: '002', nome: 'Ana Maria', telefone: '+244 912 222 333', celula: 'Juventude', ministerio: 'Ensino', data_batismo: '05/06/2019', estado: 'Activo' },
        ]
      }
    }
  },

  hoteleiro: {
    id: 'hoteleiro', nome: 'Hoteleiro', icone: 'hotel', desc: 'Gestão hoteleira e reservas', tema: 'hoteleiro', badge: 'Turismo',
    labels: { entidade_principal: 'Hóspede', acao_principal: 'Nova Reserva', entidades: 'Hóspedes' },
    api_endpoint: '/api/v1/hotel',
    kpis: [
      { id: 'ocupacao',    label: 'Taxa de Ocupação', valor: '78%', icone: 'bed-kpi', cor: '#B7950B', trend: '+5%',  tipo: 'up' },
      { id: 'reservas',    label: 'Reservas Activas', valor: 47,    icone: 'cal-kpi', cor: '#D4AC0D', trend: '+9%',  tipo: 'up' },
      { id: 'receita',     label: 'Receita do Dia',   valor: '890k',icone: 'money', cor: '#F39C12', trend: '+14%', tipo: 'up' },
      { id: 'check_ins',   label: 'Check-ins Hoje',   valor: 12,    icone: 'check-kpi', cor: '#2ECC71', trend: '+3%',  tipo: 'up' },
    ],
    sidebar: [
      { grupo: 'Principal', itens: [
        { id: 'dashboard',  label: 'Dashboard',    icone: 'grid',    rota: 'dashboard' },
        { id: 'reservas',   label: 'Reservas',     icone: 'calendar',rota: 'reservas', badge: '47' },
        { id: 'hospedes',   label: 'Hóspedes',     icone: 'users',   rota: 'hospedes' },
        { id: 'quartos',    label: 'Quartos',      icone: 'home',    rota: 'quartos' },
        { id: 'checkin',    label: 'Check-in/out', icone: 'log-in',  rota: 'checkin' },
        { id: 'restaurante',label: 'Restaurante',  icone: 'coffee',  rota: 'restaurante' },
        { id: 'financeiro', label: 'Financeiro',   icone: 'dollar',  rota: 'financeiro' },
        { id: 'configuracoes',label:'Configurações',icone:'settings', rota:'configuracoes' },
      ]}
    ],
    formularios: {
      hospedes: { titulo: 'Registo de Hóspede', seccoes: [{ titulo: 'Dados do Hóspede', campos: [
        { id: 'nome',       label: 'Nome Completo',     tipo: 'text',   obrig: true,  icone: 'user',        placeholder: 'Nome completo' },
        { id: 'passaporte', label: 'Passaporte / BI',   tipo: 'text',   obrig: true,  icone: 'credit-card', placeholder: 'Documento de identificação' },
        { id: 'nacionalidade',label:'Nacionalidade',    tipo: 'text',   obrig: true,  icone: 'globe',       placeholder: 'Ex: Angolana' },
        { id: 'telefone',   label: 'Telefone',          tipo: 'tel',    obrig: true,  icone: 'phone',       placeholder: '+244 9XX XXX XXX' },
        { id: 'email',      label: 'Email',             tipo: 'email',  obrig: false, icone: 'mail',        placeholder: 'email@dominio.com' },
        { id: 'check_in',   label: 'Data Check-in',     tipo: 'date',   obrig: true,  icone: 'log-in' },
        { id: 'check_out',  label: 'Data Check-out',    tipo: 'date',   obrig: true,  icone: 'log-out' },
        { id: 'quarto',     label: 'Nº Quarto',         tipo: 'text',   obrig: true,  icone: 'home',        placeholder: 'Ex: 201' },
        { id: 'tipo_quarto',label: 'Tipo de Quarto',    tipo: 'select', obrig: true,  icone: 'home',        opcoes: ['Standard','Superior','Deluxe','Suite','Suite Presidencial'] },
      ]}]},
    },
    tabelas: {
      hospedes: { titulo: 'Hóspedes', colunas: [
        { id: 'nome', label: 'Nome' }, { id: 'quarto', label: 'Quarto' }, { id: 'check_in', label: 'Check-in' }, { id: 'check_out', label: 'Check-out' }, { id: 'estado', label: 'Estado' }
      ], dados_exemplo: [
        { id:'001', nome:'Carlos Rodrigues', quarto:'201', check_in:'14/04/2026', check_out:'17/04/2026', estado:'Hospedado' },
        { id:'002', nome:'Sarah Williams', quarto:'305', check_in:'13/04/2026', check_out:'16/04/2026', estado:'Hospedado' },
        { id:'003', nome:'André Sousa', quarto:'102', check_in:'15/04/2026', check_out:'18/04/2026', estado:'Reservado' },
      ]}
    }
  },

  restaurante: {
    id: 'restaurante', nome: 'Restaurante', icone: 'fork-knife', desc: 'Gestão de restaurante', tema: 'restaurante', badge: 'F&B',
    labels: { entidade_principal: 'Mesa', acao_principal: 'Novo Pedido', entidades: 'Mesas' },
    api_endpoint: '/api/v1/restaurante',
    kpis: [
      { id: 'mesas',       label: 'Mesas Ocupadas',   valor: '14/20', icone: 'fork-knife', cor: '#C0392B', trend: '+70%', tipo: 'up' },
      { id: 'pedidos',     label: 'Pedidos do Dia',   valor: 89,      icone: 'clipboard-kpi', cor: '#E74C3C', trend: '+12%', tipo: 'up' },
      { id: 'facturado',   label: 'Facturado (Kz)',   valor: '345k',  icone: 'money', cor: '#F39C12', trend: '+9%',  tipo: 'up' },
      { id: 'tempo_medio', label: 'Tempo Médio (min)',valor: 22,      icone: 'timer', cor: '#E67E22', trend: '-5%',  tipo: 'down' },
    ],
    sidebar: [
      { grupo: 'Principal', itens: [
        { id: 'dashboard',  label: 'Dashboard',    icone: 'grid',    rota: 'dashboard' },
        { id: 'mesas',      label: 'Mesas',        icone: 'grid',    rota: 'mesas',   badge: '14/20' },
        { id: 'pedidos',    label: 'Pedidos',      icone: 'clipboard',rota: 'pedidos' },
        { id: 'menu',       label: 'Menu / Cardápio',icone:'book',    rota: 'menu' },
        { id: 'cozinha',    label: 'Cozinha',      icone: 'flame',   rota: 'cozinha' },
        { id: 'stock',      label: 'Stock',        icone: 'archive', rota: 'stock' },
        { id: 'financeiro', label: 'Financeiro',   icone: 'dollar',  rota: 'financeiro' },
        { id: 'configuracoes',label:'Configurações',icone:'settings', rota:'configuracoes' },
      ]}
    ],
    formularios: {
      mesas: { titulo: 'Abrir Mesa', seccoes: [{ titulo: 'Dados da Mesa', campos: [
        { id: 'numero_mesa', label: 'Número da Mesa',   tipo: 'number', obrig: true,  icone: 'hash',   placeholder: '1' },
        { id: 'pessoas',     label: 'Nº de Pessoas',    tipo: 'number', obrig: true,  icone: 'users',  placeholder: '4' },
        { id: 'garcom',      label: 'Garçom / Empregado',tipo:'text',   obrig: true,  icone: 'user',   placeholder: 'Nome do empregado' },
        { id: 'observacoes', label: 'Observações',      tipo: 'textarea',obrig:false, icone: 'edit',   placeholder: 'Alergias, preferências...' },
      ]}]},
    },
    tabelas: {
      mesas: { titulo: 'Estado das Mesas', colunas: [
        { id: 'numero', label: 'Mesa' }, { id: 'pessoas', label: 'Pessoas' }, { id: 'garcom', label: 'Garçom' }, { id: 'hora', label: 'Hora Abertura' }, { id: 'valor', label: 'Valor' }, { id: 'estado', label: 'Estado' }
      ], dados_exemplo: [
        { id:'001', numero:'Mesa 1', pessoas:'4', garcom:'António', hora:'12:30', valor:'8.500 Kz', estado:'Ocupada' },
        { id:'002', numero:'Mesa 3', pessoas:'2', garcom:'Maria', hora:'13:15', valor:'3.200 Kz', estado:'Ocupada' },
        { id:'003', numero:'Mesa 5', pessoas:'6', garcom:'Pedro', hora:'13:00', valor:'15.800 Kz', estado:'Aguarda Pagamento' },
        { id:'004', numero:'Mesa 7', pessoas:'0', garcom:'-', hora:'-', valor:'-', estado:'Disponível' },
      ]}
    }
  },

  contratos: {
    id: 'contratos', nome: 'Contratos', icone: 'contract', desc: 'Gestão de contratos e acordos', tema: 'contratos', badge: 'Jurídico',
    labels: { entidade_principal: 'Contrato', acao_principal: 'Novo Contrato', entidades: 'Contratos' },
    api_endpoint: '/api/v1/contratos',
    kpis: [
      { id: 'activos',     label: 'Contratos Activos',  valor: 124, icone: 'contract', cor: '#2C3E50', trend: '+6%',  tipo: 'up' },
      { id: 'vencer',      label: 'A Vencer (30 dias)', valor: 18,  icone: 'warn-kpi', cor: '#F39C12', trend: '+2%',  tipo: 'up' },
      { id: 'valor_total', label: 'Valor Total (M Kz)', valor: '87.5',icone:'money',cor: '#E8A020', trend: '+11%', tipo: 'up' },
      { id: 'renovados',   label: 'Renovados este Mês', valor: 9,   icone: 'refresh', cor: '#2ECC71', trend: '+3%',  tipo: 'up' },
    ],
    sidebar: [
      { grupo: 'Principal', itens: [
        { id: 'dashboard',  label: 'Dashboard',    icone: 'grid',    rota: 'dashboard' },
        { id: 'contratos',  label: 'Contratos',    icone: 'file-text',rota:'contratos', badge: '124' },
        { id: 'partes',     label: 'Partes',       icone: 'users',   rota: 'partes' },
        { id: 'alertas',    label: 'Alertas',      icone: 'bell',    rota: 'alertas', badge: '18' },
        { id: 'templates',  label: 'Modelos',      icone: 'copy',    rota: 'templates' },
        { id: 'relatorios', label: 'Relatórios',   icone: 'bar-chart',rota:'relatorios' },
        { id: 'configuracoes',label:'Configurações',icone:'settings', rota:'configuracoes' },
      ]}
    ],
    formularios: {
      contratos: { titulo: 'Registo de Contrato', seccoes: [{ titulo: 'Dados do Contrato', campos: [
        { id: 'titulo',       label: 'Título do Contrato',   tipo: 'text',    obrig: true,  icone: 'file-text', placeholder: 'Descrição breve do contrato' },
        { id: 'parte_a',      label: 'Parte A (Contratante)',tipo: 'text',    obrig: true,  icone: 'users',     placeholder: 'Nome ou empresa' },
        { id: 'parte_b',      label: 'Parte B (Contratado)', tipo: 'text',    obrig: true,  icone: 'users',     placeholder: 'Nome ou empresa' },
        { id: 'tipo',         label: 'Tipo de Contrato',     tipo: 'select',  obrig: true,  icone: 'list',      opcoes: ['Prestação de Serviços','Fornecimento','Trabalho','Arrendamento','Compra e Venda','Parceria','Outro'] },
        { id: 'valor',        label: 'Valor (Kz)',           tipo: 'number',  obrig: true,  icone: 'dollar',    placeholder: '0' },
        { id: 'data_inicio',  label: 'Data de Início',       tipo: 'date',    obrig: true,  icone: 'calendar' },
        { id: 'data_fim',     label: 'Data de Término',      tipo: 'date',    obrig: true,  icone: 'calendar' },
        { id: 'descricao',    label: 'Objecto do Contrato',  tipo: 'textarea',obrig: true,  icone: 'edit',      placeholder: 'Descrição detalhada do objecto...' },
      ]}]},
    },
    tabelas: {
      contratos: { titulo: 'Lista de Contratos', colunas: [
        { id: 'titulo', label: 'Título' }, { id: 'parte_a', label: 'Contratante' }, { id: 'parte_b', label: 'Contratado' }, { id: 'valor', label: 'Valor (Kz)' }, { id: 'data_fim', label: 'Validade' }, { id: 'estado', label: 'Estado' }
      ], dados_exemplo: [
        { id:'001', titulo:'Contrato de Obras Civis', parte_a:'Empresa ABC', parte_b:'Construtora XYZ', valor:'45.000.000', data_fim:'31/12/2026', estado:'Activo' },
        { id:'002', titulo:'Fornecimento de Equipamentos', parte_a:'Hospital Central', parte_b:'MedEquip Lda', valor:'12.500.000', data_fim:'30/06/2026', estado:'Activo' },
        { id:'003', titulo:'Arrendamento Comercial', parte_a:'João Costa', parte_b:'Loja XYZ', valor:'450.000', data_fim:'31/03/2026', estado:'A Vencer' },
      ]}
    }
  },

  servicos: {
    id: 'servicos', nome: 'Serviços', icone: 'wrench', desc: 'Gestão de serviços e assistência', tema: 'servicos', badge: 'Técnico',
    labels: { entidade_principal: 'Cliente', acao_principal: 'Nova Ordem de Serviço', entidades: 'Clientes' },
    api_endpoint: '/api/v1/servicos',
    kpis: [
      { id: 'abertas',     label: 'Ordens Abertas',      valor: 34,   icone: 'wrench', cor: '#1ABC9C', trend: '+8%',  tipo: 'up' },
      { id: 'concluidas',  label: 'Concluídas Hoje',     valor: 12,   icone: 'check-kpi', cor: '#2ECC71', trend: '+15%', tipo: 'up' },
      { id: 'tecnicos',    label: 'Técnicos em Campo',   valor: 8,    icone: 'worker', cor: '#3498DB', trend: '0%',   tipo: '' },
      { id: 'faturado',    label: 'Faturado (Kz)',       valor: '87k',icone: 'money', cor: '#F39C12', trend: '+22%', tipo: 'up' },
    ],
    sidebar: [
      { grupo: 'Principal', itens: [
        { id: 'dashboard',  label: 'Dashboard',       icone: 'grid',     rota: 'dashboard' },
        { id: 'ordens',     label: 'Ordens de Serviço',icone:'clipboard', rota: 'ordens', badge: '34' },
        { id: 'clientes',   label: 'Clientes',         icone: 'users',    rota: 'clientes' },
        { id: 'tecnicos',   label: 'Técnicos',         icone: 'tool',     rota: 'tecnicos' },
        { id: 'agendamento',label: 'Agendamento',      icone: 'calendar', rota: 'agendamento' },
        { id: 'financeiro', label: 'Financeiro',       icone: 'dollar',   rota: 'financeiro' },
        { id: 'relatorios', label: 'Relatórios',       icone: 'bar-chart',rota: 'relatorios' },
        { id: 'configuracoes',label:'Configurações',   icone: 'settings', rota: 'configuracoes' },
      ]}
    ],
    formularios: {
      ordens: { titulo: 'Ordem de Serviço', seccoes: [{ titulo: 'Dados da Ordem', campos: [
        { id: 'cliente',    label: 'Cliente',              tipo: 'search', obrig: true,  icone: 'user',    placeholder: 'Pesquisar cliente...' },
        { id: 'tipo',       label: 'Tipo de Serviço',      tipo: 'select', obrig: true,  icone: 'tool',    opcoes: ['Manutenção Preventiva','Manutenção Correctiva','Instalação','Reparação','Assistência Técnica','Consultoria'] },
        { id: 'descricao',  label: 'Descrição do Problema',tipo:'textarea',obrig: true,  icone: 'edit',    placeholder: 'Descreva o problema ou serviço...' },
        { id: 'tecnico',    label: 'Técnico Responsável',  tipo: 'select', obrig: true,  icone: 'user',    opcoes: ['Carlos Técnico','Ana Técnica','Pedro Técnico','Maria Técnica'] },
        { id: 'prioridade', label: 'Prioridade',           tipo: 'select', obrig: true,  icone: 'alert',   opcoes: ['Urgente','Alta','Normal','Baixa'] },
        { id: 'data_prev',  label: 'Data Prevista',        tipo: 'date',   obrig: true,  icone: 'calendar' },
        { id: 'valor',      label: 'Valor Orçado (Kz)',    tipo: 'number', obrig: false, icone: 'dollar',  placeholder: '0' },
      ]}]},
    },
    tabelas: {
      ordens: { titulo: 'Ordens de Serviço', colunas: [
        { id: 'id', label: 'Nº OS' }, { id: 'cliente', label: 'Cliente' }, { id: 'tipo', label: 'Tipo' }, { id: 'tecnico', label: 'Técnico' }, { id: 'prioridade', label: 'Prioridade' }, { id: 'data_prev', label: 'Data Prevista' }, { id: 'estado', label: 'Estado' }
      ], dados_exemplo: [
        { id:'OS-001', cliente:'Empresa ABC', tipo:'Manutenção Correctiva', tecnico:'Carlos Técnico', prioridade:'Urgente', data_prev:'14/04/2026', estado:'Em Curso' },
        { id:'OS-002', cliente:'João Silva', tipo:'Instalação', tecnico:'Ana Técnica', prioridade:'Normal', data_prev:'15/04/2026', estado:'Agendada' },
        { id:'OS-003', cliente:'Maria Santos', tipo:'Reparação', tecnico:'Pedro Técnico', prioridade:'Alta', data_prev:'14/04/2026', estado:'Concluída' },
      ]}
    }
  },
};

/* ============================================================
   2. BASE DE DADOS — IndexedDB
   ============================================================ */
const DB = {
  db: null,
  nome: 'bandula_db',
  versao: 1,

  async init() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.nome, this.versao);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('entidades')) {
          const store = db.createObjectStore('entidades', { keyPath: 'uuid' });
          store.createIndex('modulo', 'modulo', { unique: false });
          store.createIndex('tipo', 'tipo', { unique: false });
          store.createIndex('criado_em', 'criado_em', { unique: false });
        }
        if (!db.objectStoreNames.contains('sync_queue')) {
          db.createObjectStore('sync_queue', { keyPath: 'uuid' });
        }
        if (!db.objectStoreNames.contains('utilizadores')) {
          db.createObjectStore('utilizadores', { keyPath: 'uuid' });
        }
        if (!db.objectStoreNames.contains('configuracoes')) {
          db.createObjectStore('configuracoes', { keyPath: 'chave' });
        }
      };
      req.onsuccess = (e) => { this.db = e.target.result; resolve(this.db); };
      req.onerror   = () => reject(req.error);
    });
  },

  uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  },

  async salvar(store, dados) {
    if (!dados.uuid) dados.uuid = this.uuid();
    dados.criado_em = dados.criado_em || new Date().toISOString();
    dados.atualizado_em = new Date().toISOString();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).put(dados);
      req.onsuccess = () => resolve(dados);
      req.onerror   = () => reject(req.error);
    });
  },

  async listar(store, filtros = {}) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => {
        let dados = req.result;
        if (filtros.modulo) dados = dados.filter(d => d.modulo === filtros.modulo);
        if (filtros.tipo)   dados = dados.filter(d => d.tipo   === filtros.tipo);
        resolve(dados);
      };
      req.onerror = () => reject(req.error);
    });
  },

  async obter(store, uuid) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(uuid);
      req.onsuccess = () => resolve(req.result);
      req.onerror   = () => reject(req.error);
    });
  },

  async apagar(store, uuid) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).delete(uuid);
      req.onsuccess = () => resolve(true);
      req.onerror   = () => reject(req.error);
    });
  },

  async getConfig(chave) {
    const r = await this.obter('configuracoes', chave);
    return r ? r.valor : null;
  },

  async setConfig(chave, valor) {
    return this.salvar('configuracoes', { chave, valor });
  }
};

/* ============================================================
   3. ESTADO GLOBAL DA APLICAÇÃO
   ============================================================ */
const App = {
  estado: {
    tela_atual:   'splash',
    modulo_ativo: null,
    config_modulo: null,
    utilizador:   null,
    empresa:      null,
    secao_ativa:  'dashboard',
    sidebar_mini: false,
    permissoes:   [],
  },

  // Elemento do logo para usar nos spinners
  logo_src: '',

  init() {
    // Carregar logo
    this.logo_src = document.getElementById('app-logo-src')?.src || '';

    // Splash screen
    this.animarSplash().then(() => this.verificarSetup());
  },

  async animarSplash() {
    const el = document.getElementById('splash-status');

    // Inicializar o BD primeiro, antes de qualquer outra coisa
    try {
      if (el) el.textContent = 'Inicializando base de dados...';
      await DB.init();
    } catch (err) {
      console.error('Erro ao inicializar IndexedDB:', err);
      if (el) el.textContent = 'Erro ao inicializar base de dados. Recarregue a página.';
      return; // impede o fluxo de continuar com BD quebrado
    }

    const statuses = [
      'Carregando metadados dos módulos...',
      'Verificando configurações...',
      'Pronto!'
    ];
    for (let i = 0; i < statuses.length; i++) {
      await delay(500);
      if (el) el.textContent = statuses[i];
    }
    await delay(400);
  },

  async verificarSetup() {
    const empresa = await DB.getConfig('empresa');
    const modulo  = await DB.getConfig('modulo_ativo');
    const user    = await DB.getConfig('ultimo_user');
    // Aplicar tema guardado imediatamente (evita flash sem tema)
    const temaGuardado = await DB.getConfig('tema_ativo');
    if (temaGuardado) document.body.setAttribute('data-theme', temaGuardado);

    if (!empresa || !modulo) {
      // Primeiro acesso — selecionar módulo
      this.irPara('module-select');
    } else {
      // Já configurado — ir ao login
      this.estado.modulo_ativo = modulo;
      this.estado.config_modulo = MODULES_CONFIG[modulo];
      this.estado.empresa = empresa;
      this.aplicarTema(this.estado.config_modulo.tema);
      this.irPara('login');
    }
  },

  async selecionarModulo(id) {
    const cfg = MODULES_CONFIG[id];
    if (!cfg) return;
    this.estado.modulo_ativo = id;
    this.estado.config_modulo = cfg;
    this.aplicarTema(cfg.tema);
    await DB.setConfig('modulo_ativo', id);
    localStorage.setItem('bandula_modulo', id);
    this.irPara('setup');
    Setup.iniciar(cfg);
  },

  async login(username, password) {
    // Verificar utilizador no DB
    const users = await DB.listar('utilizadores');
    const user = users.find(u => u.username === username);

    if (!user) {
      UI.toast('error', 'Erro de Login', 'Utilizador não encontrado.');
      return false;
    }
    // Simples comparação (produção: usar hash)
    if (user.password !== password) {
      UI.toast('error', 'Erro de Login', 'Palavra-passe incorrecta.');
      return false;
    }
    this.estado.utilizador = user;
    this.estado.permissoes = user.permissoes || ['leitura'];
    await DB.setConfig('ultimo_user', username);
    this.irPara('app');
    Dashboard.render();
    return true;
  },

  logout() {
    this.estado.utilizador = null;
    this.estado.permissoes = [];
    this.irPara('login');
  },

  irPara(tela) {
    // Ocultar todas as telas
    ['splash-screen','module-select-screen','setup-screen','login-screen','app'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('active');
    });

    if (tela === 'splash') {
      document.getElementById('splash-screen').classList.remove('hidden');
      document.getElementById('splash-screen').classList.add('active');
    } else if (tela === 'module-select') {
      document.getElementById('splash-screen').classList.add('hidden');
      document.getElementById('module-select-screen').classList.add('active');
      ModuleSelect.render();
    } else if (tela === 'setup') {
      document.getElementById('setup-screen').classList.add('active');
    } else if (tela === 'login') {
      document.getElementById('splash-screen').classList.add('hidden');
      document.getElementById('login-screen').classList.add('active');
      LoginScreen.render();
    } else if (tela === 'app') {
      document.getElementById('login-screen').classList.remove('active');
      document.getElementById('app').classList.add('active');
      MainApp.init();
    }
    this.estado.tela_atual = tela;
  },

  aplicarTema(tema) {
    const t = tema || 'hospitalar';
    document.body.setAttribute('data-theme', t);
    // Persistir para que recarregamentos mantenham o tema
    DB.setConfig('tema_ativo', t).catch(() => {});
  },

  temPermissao(perm) {
    return this.estado.permissoes.includes('admin') || this.estado.permissoes.includes(perm);
  }
};

/* ============================================================
   4. FUNÇÃO MÃE — LOADING COM LOGO GIRANDO
   ============================================================ */
const Loading = {
  overlay: null,
  logo: null,
  text: null,

  init() {
    this.overlay = document.getElementById('loading-overlay');
    this.logo = document.getElementById('loading-logo');
    this.text = document.getElementById('loading-text');
  },

  async executar(fn, mensagem = 'Processando') {
    this.mostrar(mensagem);
    await delay(600); // Efeito mínimo de 600ms conforme requisito
    let resultado;
    try {
      resultado = await fn();
    } catch (err) {
      this.ocultar();
      UI.dialog('error', 'Erro', err.message || 'Ocorreu um erro inesperado.');
      return null;
    }
    this.ocultar();
    return resultado;
  },

  mostrar(msg = 'Carregando') {
    if (this.text) this.text.textContent = msg;
    this.overlay.classList.add('active');
  },

  ocultar() {
    this.overlay.classList.remove('active');
  }
};

/* ============================================================
   5. UI — COMPONENTES DE INTERFACE
   ============================================================ */
const UI = {
  toast(tipo, titulo, msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const icons = { success: ICONS.check, error: ICONS['x-circle'], warning: ICONS['alert-triangle'], info: ICONS['info'] };
    toast.className = `toast ${tipo}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[tipo] || 'ℹ'}</span>
      <div class="toast-content">
        <div class="toast-title">${titulo}</div>
        <div class="toast-msg">${msg}</div>
      </div>
      <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
      <div class="toast-progress"></div>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('out');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  dialog(tipo, titulo, msg, cb) {
    const overlay = document.getElementById('dialog-overlay');
    const icons = { success: ICONS.check, error: ICONS['x-circle'], warning: ICONS['alert-triangle'], info: ICONS['info'] };
    overlay.innerHTML = `
      <div class="dialog-box">
        <div class="dialog-icon ${tipo}">${icons[tipo] || 'ℹ'}</div>
        <div class="dialog-title">${titulo}</div>
        <div class="dialog-msg">${msg}</div>
        <button class="dialog-btn" id="dialog-ok-btn">OK</button>
      </div>
    `;
    overlay.classList.add('active');
    document.getElementById('dialog-ok-btn').onclick = () => {
      overlay.classList.remove('active');
      if (cb) cb();
    };
  },

  // Renderiza formulário a partir de metadados
  renderFormulario(config, id_form = 'form-dinamico') {
    if (!config) return '<p class="text-muted">Formulário não configurado para este módulo.</p>';
    let html = `<form id="${id_form}" novalidate>`;
    config.seccoes.forEach(sec => {
      html += `<div class="form-section-title"><span>${ICONS.clipboard}</span> ${sec.titulo}</div>`;
      const campos = sec.campos;
      // Agrupar em rows de 2 para campos curtos
      let i = 0;
      while (i < campos.length) {
        const c = campos[i];
        const proximo = campos[i + 1];
        const ehLongo = ['textarea'].includes(c.tipo);
        const proxLongo = proximo && ['textarea'].includes(proximo.tipo);

        if (!ehLongo && proximo && !proxLongo) {
          html += `<div class="form-row col-2">`;
          html += this.renderCampo(c);
          html += this.renderCampo(proximo);
          html += `</div>`;
          i += 2;
        } else {
          html += this.renderCampo(c);
          i++;
        }
      }
    });
    html += `</form>`;
    return html;
  },

  renderCampo(c) {
    const req = c.obrig ? '<span class="required">*</span>' : '';
    const icon = ICONS[c.icone] || ICONS['edit'];
    let input = '';

    if (c.tipo === 'select') {
      input = `<div class="input-wrap">
        <span class="input-icon">${icon}</span>
        <select class="form-control" id="${c.id}" name="${c.id}" ${c.obrig ? 'required' : ''}>
          <option value="">Seleccione...</option>
          ${(c.opcoes || []).map(o => `<option value="${o}">${o}</option>`).join('')}
        </select>
      </div>`;
    } else if (c.tipo === 'textarea') {
      input = `<div class="input-wrap">
        <span class="input-icon" style="top:14px">${icon}</span>
        <textarea class="form-control" id="${c.id}" name="${c.id}" placeholder="${c.placeholder || ''}" ${c.obrig ? 'required' : ''}></textarea>
      </div>`;
    } else {
      input = `<div class="input-wrap">
        <span class="input-icon">${icon}</span>
        <input type="${c.tipo}" class="form-control" id="${c.id}" name="${c.id}"
          placeholder="${c.placeholder || ''}" ${c.obrig ? 'required' : ''}>
      </div>`;
    }

    return `<div class="form-group">
      <label class="form-label" for="${c.id}">${c.label}${req}</label>
      ${input}
      <div class="form-error" id="err-${c.id}">Campo obrigatório</div>
    </div>`;
  },

  validarFormulario(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    let valido = true;
    form.querySelectorAll('[required]').forEach(el => {
      const err = document.getElementById('err-' + el.name);
      if (!el.value.trim()) {
        el.classList.add('error');
        if (err) err.classList.add('show');
        valido = false;
      } else {
        el.classList.remove('error');
        if (err) err.classList.remove('show');
      }
    });
    return valido;
  },

  getFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return {};
    const data = {};
    new FormData(form).forEach((v, k) => data[k] = v);
    return data;
  },

  // Renderiza tabela a partir de metadados
  renderTabela(config, opts = {}) {
    if (!config) return '';
    const { colunas, dados_exemplo: dados = [], titulo } = config;
    return `
      <div class="card">
        <div class="table-toolbar">
          <div class="table-search">
            ${ICONS.search}
            <input type="text" placeholder="Pesquisar..." oninput="UI.filtrarTabela(this)">
          </div>
          <div class="table-filters">
            <select class="filter-select">
              <option>Todos</option>
              <option>Activos</option>
              <option>Inactivos</option>
            </select>
          </div>
          <div style="display:flex;gap:8px;margin-left:auto">
            <button class="btn btn-secondary btn-sm" onclick="acaoComLoading('Exportando Excel...', () => simularExport('Excel'))">
              <span class="btn-label">${ICONS["bar-chart"]} Excel</span>
            </button>
            <button class="btn btn-secondary btn-sm" onclick="acaoComLoading('Gerando PDF...', () => simularExport('PDF'))">
              <span class="btn-label">${ICONS["file-text"]} PDF</span>
            </button>
          </div>
          <span class="table-count">${dados.length} registos</span>
        </div>
        <div class="table-wrap">
          <table class="table" id="tabela-principal">
            <thead>
              <tr>
                <th><input type="checkbox" onclick="UI.selectAll(this)"></th>
                ${colunas.map(c => `<th>${c.label}</th>`).join('')}
                <th>Acções</th>
              </tr>
            </thead>
            <tbody>
              ${dados.map(linha => `
                <tr>
                  <td><input type="checkbox" class="row-check"></td>
                  ${colunas.map(c => {
                    const val = linha[c.id] || '-';
                    if (c.id === 'estado') return `<td>${UI.badgeEstado(val)}</td>`;
                    return `<td>${val}</td>`;
                  }).join('')}
                  <td>
                    <div style="display:flex;gap:4px">
                      <button class="btn btn-ghost btn-icon btn-sm" onclick="acaoComLoading('Carregando dados...', () => verRegisto('${linha.id}'))" title="Ver detalhes">${ICONS.eye}</button>
                      <button class="btn btn-ghost btn-icon btn-sm" onclick="acaoComLoading('Carregando formulário...', () => editarRegisto('${linha.id}'))" title="Editar">${ICONS.edit}</button>
                      <button class="btn btn-danger btn-icon btn-sm" onclick="confirmarApagar('${linha.id}')" title="Apagar">${ICONS.trash}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="pagination">
          <button class="page-btn" disabled>${ICONS['chevron-left']}</button>
          <button class="page-btn active">1</button>
          <button class="page-btn">2</button>
          <button class="page-btn">3</button>
          <button class="page-btn">${ICONS['chevron-right']}</button>
        </div>
      </div>`;
  },

  badgeEstado(estado) {
    const mapa = {
      'Activo': 'badge-success', 'Activa': 'badge-success', 'Disponível': 'badge-success', 'Concluída': 'badge-success', 'Pago': 'badge-success', 'Hospedado': 'badge-success',
      'Internado': 'badge-info', 'Urgência': 'badge-danger', 'Em Curso': 'badge-info', 'Agendada': 'badge-info', 'Reservado': 'badge-info',
      'Alta': 'badge-muted', 'Disponível': 'badge-muted', 'Inactivo': 'badge-muted',
      'A Vencer': 'badge-warning', 'Pendente': 'badge-warning', 'Aguarda Pagamento': 'badge-warning',
      'VIP': 'badge-primary', 'Ocupada': 'badge-warning',
    };
    const cls = mapa[estado] || 'badge-muted';
    return `<span class="badge ${cls}">${estado}</span>`;
  },

  filtrarTabela(input) {
    const texto = input.value.toLowerCase();
    const tabela = document.getElementById('tabela-principal');
    if (!tabela) return;
    tabela.querySelectorAll('tbody tr').forEach(tr => {
      tr.style.display = tr.textContent.toLowerCase().includes(texto) ? '' : 'none';
    });
  },

  selectAll(cb) {
    document.querySelectorAll('.row-check').forEach(c => c.checked = cb.checked);
  },

  // Abrir modal
  abrirModal(titulo, conteudo, opts = {}) {
    const overlay = document.getElementById('modal-global');
    overlay.innerHTML = `
      <div class="modal ${opts.tamanho || ''}">
        <div class="modal-header">
          <h3 class="modal-title">${titulo}</h3>
          <button class="modal-close" onclick="UI.fecharModal()">&times;</button>
        </div>
        <div class="modal-body">${conteudo}</div>
        ${opts.footer || ''}
      </div>`;
    overlay.classList.add('active');
  },

  fecharModal() {
    document.getElementById('modal-global').classList.remove('active');
  }
};

/* ============================================================
   6. ÍCONES SVG (biblioteca inline)
   ============================================================ */
/* Helper: retorna o SVG grande do ícone do módulo activo */
function getModuleIcon(key) {
  const svg = MODULE_ICONS[key] || MODULE_ICONS['package'];
  return `<span style="display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;background:rgba(var(--clr-primary-rgb),0.15);border-radius:12px;color:var(--clr-primary)">${svg}</span>`;
}

/* Ícones grandes para os cards de módulo */
const MODULE_ICONS = {
  'hospital':   `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/><line x1="12" y1="5" x2="12" y2="10"/><line x1="9.5" y1="7.5" x2="14.5" y2="7.5"/></svg>`,
  'graduation': `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  'cart':       `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  'church':     `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 22V10l-6-6-6 6v12"/><rect x="9" y="15" width="6" height="7"/><path d="M12 2v4M10 4h4"/></svg>`,
  'hotel':      `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/><rect x="9" y="11" width="4" height="3" rx="1"/></svg>`,
  'fork-knife': `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>`,
  'contract':   `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  'wrench':     `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  'package':    `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
};

/* KPI icon map */
const KPI_ICONS = {
  'bed-kpi':       `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
  'clipboard-kpi': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>`,
  'doctor':        `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><line x1="12" y1="11" x2="12" y2="15"/><line x1="10" y1="13" x2="14" y2="13"/></svg>`,
  'siren':         `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  'microscope':    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="18" r="3"/><path d="M9 9h6M9 6a3 3 0 0 1 6 0v7H9V6z"/><line x1="6" y1="21" x2="18" y2="21"/></svg>`,
  'check-kpi':     `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  'student':       `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  'school':        `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  'teacher':       `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  'money':         `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/><circle cx="12" cy="15" r="2"/></svg>`,
  'chart-kpi':     `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  'person':        `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  'pray':          `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8v-5"/></svg>`,
  'group':         `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  'cal-kpi':       `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  'warn-kpi':      `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  'refresh':       `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
  'worker':        `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M16 11h6M19 8v6"/></svg>`,
  'timer':         `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  'rocket':        `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  'x-circle':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
  'info':          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
};

const ICONS = {
  'grid':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  'users':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  'user':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  'calendar':  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  'bed':       `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
  'alert':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  'scissors':  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
  'heart':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  'smile':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 13s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
  'shield':    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  'activity':  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  'crosshair': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>`,
  'flask':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3H15M9 3L5 21H19L15 3M9 3H15"/></svg>`,
  'monitor':   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  'package':   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  'archive':   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
  'briefcase': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  'dollar':    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  'bar-chart': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  'settings':  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  'search':    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  'bell':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  'menu':      `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  'lock':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  'eye':       `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  'edit':      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  'trash':     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  'plus':      `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  'chevron-right': `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  'chevron-left':  `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  'log-out':   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  'log-in':    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`,
  'home':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  'book':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  'file-text': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  'copy':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  'shopping-cart':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  'coffee':    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  'phone':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  'mail':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  'map-pin':   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  'globe':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  'droplet':   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  'thermometer':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>`,
  'loader':    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>`,
  'message-square':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  'clipboard': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>`,
  'alert-circle':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  'alert-triangle':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  'credit-card':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  'award':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  'clock':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  'check-circle':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  'tag':       `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  'hash':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>`,
  'star':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  'wind':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>`,
  'tool':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  'list':      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  'flame':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  'check':     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  'circle':    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>`,
  'move-vertical':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 18 12 22 16 18"/><polyline points="8 6 12 2 16 6"/><line x1="12" y1="2" x2="12" y2="22"/></svg>`,
};

/* ============================================================
   7. TELA DE SELECÇÃO DE MÓDULO
   ============================================================ */
const ModuleSelect = {
  render() {
    const grid = document.getElementById('module-grid');
    if (!grid) return;
    grid.innerHTML = Object.values(MODULES_CONFIG).map(m => `
      <div class="module-card" data-tema="${m.tema}" onclick="App.selecionarModulo('${m.id}')">
        <span class="module-card-badge">${m.badge}</span>
        <div class="module-card-icon">${MODULE_ICONS[m.icone] || MODULE_ICONS.package}</div>
        <div class="module-card-name">${m.nome}</div>
        <div class="module-card-desc">${m.desc}</div>
      </div>
    `).join('');
  }
};

/* ============================================================
   8. SETUP — CONFIGURAÇÃO INICIAL
   ============================================================ */
const Setup = {
  passo_atual: 1,
  total_passos: 3,
  cfg: null,

  iniciar(cfg) {
    this.cfg = cfg;
    this.passo_atual = 1;
    this.renderPasso(1);
  },

  renderPasso(n) {
    const container = document.getElementById('setup-conteudo');
    if (!container) return;

    // Atualizar steps
    document.querySelectorAll('.setup-step').forEach((el, i) => {
      el.classList.toggle('active', i + 1 === n);
      el.classList.toggle('done', i + 1 < n);
    });

    if (n === 1) container.innerHTML = this.htmlPassoEmpresa();
    else if (n === 2) container.innerHTML = this.htmlPassoAdmin();
    else if (n === 3) container.innerHTML = this.htmlPassoConcluir();
  },

  htmlPassoEmpresa() {
    const c = this.cfg;
    return `
      <div class="setup-card">
        <h2>Configuração da ${c.nome === 'Igrejas' ? 'Igreja' : c.nome === 'Escolar' ? 'Escola' : 'Empresa'}</h2>
        <p>Configure os dados principais da sua instituição para o módulo <strong>${c.nome}</strong>.</p>
        <form id="form-empresa" novalidate>
          <div class="form-row col-2">
            <div class="form-group">
              <label class="form-label">Nome da Instituição <span class="required">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.home}</span>
                <input type="text" class="form-control" id="emp_nome" name="nome" placeholder="Nome oficial" required>
              </div>
              <div class="form-error" id="err-emp_nome">Campo obrigatório</div>
            </div>
            <div class="form-group">
              <label class="form-label">NIF / Registo <span class="required">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.hash}</span>
                <input type="text" class="form-control" id="emp_nif" name="nif" placeholder="Número de Identificação" required>
              </div>
              <div class="form-error" id="err-emp_nif">Campo obrigatório</div>
            </div>
          </div>
          <div class="form-row col-2">
            <div class="form-group">
              <label class="form-label">Telefone</label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.phone}</span>
                <input type="tel" class="form-control" id="emp_tel" name="telefone" placeholder="+244 2XX XXX XXX">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.mail}</span>
                <input type="email" class="form-control" id="emp_email" name="email" placeholder="geral@instituicao.ao">
              </div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Morada</label>
            <div class="input-wrap">
              <span class="input-icon">${ICONS['map-pin']}</span>
              <input type="text" class="form-control" id="emp_morada" name="morada" placeholder="Endereço completo">
            </div>
          </div>
          <div class="form-row col-2">
            <div class="form-group">
              <label class="form-label">URL API REST (Opcional)</label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.globe}</span>
                <input type="url" class="form-control" id="emp_api" name="api_url" placeholder="https://api.servidor.ao">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">API Key (Opcional)</label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.lock}</span>
                <input type="text" class="form-control" id="emp_apikey" name="api_key" placeholder="sk-xxxxxxxxxxxx">
              </div>
            </div>
          </div>
        </form>
        <div style="display:flex;justify-content:flex-end;margin-top:24px">
          <button class="btn btn-primary btn-lg" onclick="Setup.avancar(1)">
            <span class="btn-label">Continuar ${ICONS['chevron-right']}</span>
          </button>
        </div>
      </div>`;
  },

  htmlPassoAdmin() {
    return `
      <div class="setup-card">
        <h2>Criar Utilizador Administrador</h2>
        <p>Crie o primeiro utilizador com acesso total ao sistema.</p>
        <form id="form-admin" novalidate>
          <div class="form-row col-2">
            <div class="form-group">
              <label class="form-label">Nome Completo <span class="required">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.user}</span>
                <input type="text" class="form-control" id="adm_nome" name="nome" placeholder="Nome do administrador" required>
              </div>
              <div class="form-error" id="err-adm_nome">Campo obrigatório</div>
            </div>
            <div class="form-group">
              <label class="form-label">Utilizador (Login) <span class="required">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.user}</span>
                <input type="text" class="form-control" id="adm_user" name="username" placeholder="Ex: admin" required>
              </div>
              <div class="form-error" id="err-adm_user">Campo obrigatório</div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email <span class="required">*</span></label>
            <div class="input-wrap">
              <span class="input-icon">${ICONS.mail}</span>
              <input type="email" class="form-control" id="adm_email" name="email" placeholder="admin@instituicao.ao" required>
            </div>
            <div class="form-error" id="err-adm_email">Campo obrigatório</div>
          </div>
          <div class="form-row col-2">
            <div class="form-group">
              <label class="form-label">Palavra-passe <span class="required">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.lock}</span>
                <input type="password" class="form-control" id="adm_pass" name="password" placeholder="Mínimo 6 caracteres" required>
              </div>
              <div class="form-error" id="err-adm_pass">Campo obrigatório</div>
            </div>
            <div class="form-group">
              <label class="form-label">Confirmar Palavra-passe <span class="required">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">${ICONS.lock}</span>
                <input type="password" class="form-control" id="adm_pass2" name="password2" placeholder="Repetir palavra-passe" required>
              </div>
              <div class="form-error" id="err-adm_pass2">Palavras-passe não coincidem</div>
            </div>
          </div>
        </form>
        <div style="display:flex;justify-content:space-between;margin-top:24px">
          <button class="btn btn-ghost" onclick="Setup.voltar()">← Voltar</button>
          <button class="btn btn-primary btn-lg" onclick="Setup.avancar(2)">
            <span class="btn-label">Continuar ${ICONS['chevron-right']}</span>
          </button>
        </div>
      </div>`;
  },

  htmlPassoConcluir() {
    const c = this.cfg;
    return `
      <div class="setup-card" style="text-align:center">
        <div style="width:72px;height:72px;border-radius:50%;background:rgba(var(--clr-primary-rgb),0.12);border:2px solid rgba(var(--clr-primary-rgb),0.3);display:flex;align-items:center;justify-content:center;margin:0 auto 20px;color:var(--clr-primary);animation:dialog-pop 0.4s ease">${MODULE_ICONS[c.icone] || MODULE_ICONS.package}</div>
        <h2>Tudo pronto!</h2>
        <p>O sistema <strong>BANDULA</strong> foi configurado com o módulo <strong>${c.nome}</strong>.<br>Clique em iniciar para aceder ao sistema.</p>
        <div style="background:var(--clr-bg3);border:1px solid var(--clr-border);border-radius:var(--radius-md);padding:16px;margin:20px 0;text-align:left">
          <div style="font-size:0.76rem;color:var(--clr-text-3);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.06em">Resumo da Configuração</div>
          <div id="setup-resumo" style="font-size:0.84rem;color:var(--clr-text-2);line-height:2"></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:24px">
          <button class="btn btn-ghost" onclick="Setup.voltar()">← Voltar</button>
          <button class="btn btn-primary btn-lg" id="btn-iniciar" onclick="Setup.concluir()">
            <span class="btn-label">${KPI_ICONS.rocket} Iniciar Sistema</span>
          </button>
        </div>
      </div>`;
  },

  async avancar(passo) {
    if (passo === 1) {
      const nome = document.getElementById('emp_nome')?.value.trim();
      const nif  = document.getElementById('emp_nif')?.value.trim();
      if (!nome) { document.getElementById('emp_nome').classList.add('error'); document.getElementById('err-emp_nome').classList.add('show'); return; }
      if (!nif)  { document.getElementById('emp_nif').classList.add('error');  document.getElementById('err-emp_nif').classList.add('show');  return; }
      this._empresa = {
        nome,  nif,
        telefone: document.getElementById('emp_tel')?.value || '',
        email:    document.getElementById('emp_email')?.value || '',
        morada:   document.getElementById('emp_morada')?.value || '',
        api_url:  document.getElementById('emp_api')?.value || '',
        api_key:  document.getElementById('emp_apikey')?.value || '',
        modulo:   this.cfg.id,
      };
    } else if (passo === 2) {
      const nome  = document.getElementById('adm_nome')?.value.trim();
      const user  = document.getElementById('adm_user')?.value.trim();
      const email = document.getElementById('adm_email')?.value.trim();
      const pass  = document.getElementById('adm_pass')?.value;
      const pass2 = document.getElementById('adm_pass2')?.value;
      if (!nome)  { document.getElementById('adm_nome').classList.add('error'); document.getElementById('err-adm_nome').classList.add('show'); return; }
      if (!user)  { document.getElementById('adm_user').classList.add('error'); document.getElementById('err-adm_user').classList.add('show'); return; }
      if (!email) { document.getElementById('adm_email').classList.add('error');document.getElementById('err-adm_email').classList.add('show'); return; }
      if (!pass || pass.length < 6) { document.getElementById('adm_pass').classList.add('error'); document.getElementById('err-adm_pass').classList.add('show'); return; }
      if (pass !== pass2) { document.getElementById('adm_pass2').classList.add('error'); document.getElementById('err-adm_pass2').classList.add('show'); return; }
      this._admin = { nome, username: user, email, password: pass, permissoes: ['admin'], modulo: this.cfg.id };
    }

    this.passo_atual = passo + 1;
    this.renderPasso(this.passo_atual);

    if (this.passo_atual === 3) {
      setTimeout(() => {
        const r = document.getElementById('setup-resumo');
        if (r && this._empresa && this._admin) {
          r.innerHTML = `
            <div>${ICONS.home} <strong>Instituição:</strong> ${this._empresa.nome}</div>
            <div>${ICONS.lock} <strong>NIF:</strong> ${this._empresa.nif}</div>
            <div>${ICONS.user} <strong>Administrador:</strong> ${this._admin.nome} (${this._admin.username})</div>
            <div>${ICONS.package} <strong>Módulo:</strong> ${this.cfg.nome}</div>
          `;
        }
      }, 50);
    }
  },

  voltar() {
    if (this.passo_atual > 1) {
      this.passo_atual--;
      this.renderPasso(this.passo_atual);
    }
  },

  async concluir() {
    const btn = document.getElementById('btn-iniciar');
    btn.classList.add('loading');
    btn.disabled = true;

    await delay(600);

    try {
      await DB.salvar('configuracoes', { chave: 'empresa', valor: this._empresa });
      await DB.salvar('utilizadores', this._admin);
      await DB.setConfig('modulo_ativo', this.cfg.id);

      App.estado.empresa = this._empresa;
      App.estado.modulo_ativo = this.cfg.id;
      App.estado.config_modulo = this.cfg;

      btn.classList.remove('loading');
      UI.dialog('success', 'Sistema Configurado!', `O sistema BANDULA foi configurado com sucesso. Módulo ${this.cfg.nome} activado.`, () => {
        App.irPara('login');
      });
    } catch (err) {
      btn.classList.remove('loading');
      btn.disabled = false;
      UI.toast('error', 'Erro', 'Falha ao guardar configurações: ' + err.message);
    }
  }
};

/* ============================================================
   9. TELA DE LOGIN
   ============================================================ */
const LoginScreen = {
  render() {
    const cfg = App.estado.config_modulo;
    const empresa = App.estado.empresa;
    const loginCard = document.querySelector('#login-screen .login-card');
    if (!loginCard) return;

    loginCard.innerHTML = `
      <div class="login-logo">
        <img src="${App.logo_src}" alt="BANDULA">
        <span>BAND<em>ULA</em></span>
      </div>
      <div class="login-title">Bem-vindo!</div>
      <div class="login-sub">${empresa ? empresa.nome : 'Sistema Multimodular de Gestão'}</div>
      ${cfg ? `<div class="login-module-badge"><span style="display:inline-flex;vertical-align:middle;color:var(--clr-primary)">${MODULE_ICONS[cfg.icone] || ""}</span> ${cfg.nome}</div>` : ''}
      <form id="login-form" novalidate>
        <div class="form-group">
          <label class="form-label">Utilizador <span class="required">*</span></label>
          <div class="input-wrap">
            <span class="input-icon">${ICONS.user}</span>
            <input type="text" class="form-control" id="login-user" placeholder="Nome de utilizador" required autocomplete="username">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Palavra-passe <span class="required">*</span></label>
          <div class="input-wrap">
            <span class="input-icon">${ICONS.lock}</span>
            <input type="password" class="form-control" id="login-pass" placeholder="Palavra-passe" required autocomplete="current-password">
          </div>
        </div>
        <button type="button" class="btn btn-primary btn-block btn-lg mt-16" id="btn-login" onclick="LoginScreen.fazerLogin()">
          <span class="btn-label">${ICONS['log-in']} Entrar</span>
        </button>
      </form>
      <div style="margin-top:16px;text-align:center">
        <button class="btn btn-ghost btn-sm" onclick="App.irPara('module-select')">← Trocar Módulo</button>
      </div>
    `;

    // Enter key
    loginCard.querySelector('#login-pass').addEventListener('keydown', e => {
      if (e.key === 'Enter') this.fazerLogin();
    });
  },

  async fazerLogin() {
    const btn = document.getElementById('btn-login');
    const user = document.getElementById('login-user')?.value.trim();
    const pass = document.getElementById('login-pass')?.value;
    if (!user || !pass) {
      UI.toast('warning', 'Atenção', 'Preencha o utilizador e a palavra-passe.');
      return;
    }
    btn.classList.add('loading');
    btn.disabled = true;
    await delay(600);
    const ok = await App.login(user, pass);
    if (!ok) {
      btn.classList.remove('loading');
      btn.disabled = false;
    }
  }
};

/* ============================================================
   10. APP PRINCIPAL — LAYOUT E NAVEGAÇÃO
   ============================================================ */
const MainApp = {
  init() {
    this.renderLayout();
    this.bindEventos();
    Sidebar.renderNav();
    Dashboard.render();
    // Atualizar ícone do header após renderizar layout
    setTimeout(() => BandulaTheme.apply(localStorage.getItem(BandulaTheme.PREF_KEY) || 'dark'), 50);
  },

  renderLayout() {
    const cfg = App.estado.config_modulo;
    const user = App.estado.utilizador;
    const empresa = App.estado.empresa;

    document.getElementById('app').innerHTML = `
      <!-- Sidebar -->
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-head">
          <img src="${App.logo_src}" alt="BANDULA" id="sidebar-logo">
          <span class="sidebar-brand">BAND<em>ULA</em></span>
        </div>
        <div class="sidebar-body" id="sidebar-nav"></div>
        <div class="sidebar-footer">
          <div class="sidebar-user" onclick="abrirPerfil()" title="${user?.nome || 'Utilizador'}">
            <div class="sidebar-avatar">${initials(user?.nome || 'AD')}</div>
            <div class="sidebar-user-info">
              <div class="sidebar-user-name">${user?.nome || 'Administrador'}</div>
              <div class="sidebar-user-role">${user?.permissoes?.[0] || 'Admin'} • ${cfg?.nome || ''}</div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Overlay mobile sidebar -->
      <div class="sidebar-overlay" id="sidebar-overlay" onclick="Sidebar.fecharMobile()"></div>

      <!-- Main wrap -->
      <div class="main-wrap" id="main-wrap">
        <!-- Header -->
        <header class="main-header" id="main-header">
          <button class="header-toggle" id="btn-toggle-sidebar" title="Expandir/Recolher sidebar">
            ${ICONS.menu}
          </button>
          <nav class="header-breadcrumb" id="header-breadcrumb">
            <span style="display:inline-flex;color:var(--clr-primary)">${MODULE_ICONS[cfg?.icone] || ""}</span>
            <span class="sep">›</span>
            <span class="current" id="breadcrumb-current">Dashboard</span>
          </nav>
          <div class="header-search">
            ${ICONS.search}
            <input type="text" placeholder="Pesquisar no sistema..." id="global-search">
          </div>
          <div class="header-right">
            <button class="header-btn" id="header-theme-toggle" onclick="BandulaTheme.toggle()" title="Alternar modo claro/escuro" style="margin-right:8px">
              <span id="theme-icon-header"></span>
            </button>
            <div class="dropdown" style="position:relative">
              <button class="header-btn" id="btn-notif" onclick="toggleNotif()">
                ${ICONS.bell}
                <span class="header-notif-dot"></span>
              </button>
              <div class="notif-panel" id="notif-panel">
                <div class="notif-head">
                  <span>Notificações</span>
                  <button class="btn btn-ghost btn-sm">Limpar</button>
                </div>
                <div class="notif-item unread">
                  <div class="notif-dot"></div>
                  <div>
                    <div class="notif-text">3 novos pacientes registados hoje</div>
                    <div class="notif-time">Há 5 minutos</div>
                  </div>
                </div>
                <div class="notif-item unread">
                  <div class="notif-dot"></div>
                  <div>
                    <div class="notif-text">Medicamento em stock mínimo: Paracetamol</div>
                    <div class="notif-time">Há 1 hora</div>
                  </div>
                </div>
                <div class="notif-item">
                  <div class="notif-dot" style="background:var(--clr-text-3)"></div>
                  <div>
                    <div class="notif-text">Relatório mensal disponível</div>
                    <div class="notif-time">Há 3 horas</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="dropdown" style="position:relative">
              <div class="header-user" id="header-user-btn" onclick="toggleUserMenu()">
                <div class="h-avatar">${initials(user?.nome || 'AD')}</div>
                <div>
                  <div class="h-name">${user?.nome?.split(' ')[0] || 'Admin'}</div>
                  <div class="h-role">${user?.permissoes?.[0] || 'Admin'}</div>
                </div>
              </div>
              <div class="dropdown-menu" id="user-menu">
                <div class="dropdown-item" onclick="abrirPerfil()">${ICONS.user} Meu Perfil</div>
                <div class="dropdown-item" onclick="navegarPara('configuracoes')">${ICONS.settings} Configurações</div>
                <div class="dropdown-sep"></div>
                <div class="dropdown-item danger" onclick="App.logout()">${ICONS['log-out']} Sair</div>
              </div>
            </div>
          </div>
        </header>

        <!-- Content area -->
        <main class="main-content" id="main-content">
          <!-- Conteúdo dinâmico será injectado aqui -->
        </main>
      </div>

      <!-- Modal Global -->
      <div class="modal-overlay" id="modal-global" onclick="e => { if(e.target===this) UI.fecharModal(); }"></div>
    `;
  },

  bindEventos() {
    // Toggle sidebar
    document.getElementById('btn-toggle-sidebar')?.addEventListener('click', () => {
      Sidebar.toggle();
    });

    // Fechar dropdowns ao clicar fora
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#btn-notif') && !e.target.closest('#notif-panel')) {
        document.getElementById('notif-panel')?.classList.remove('open');
      }
      if (!e.target.closest('#header-user-btn') && !e.target.closest('#user-menu')) {
        document.getElementById('user-menu')?.classList.remove('open');
      }
    });

    // Modal overlay fecha ao clicar fora
    document.getElementById('modal-global')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-global') UI.fecharModal();
    });
  }
};

/* ============================================================
   11. SIDEBAR
   ============================================================ */
const Sidebar = {
  render: null,

  renderNav() {
    const nav = document.getElementById('sidebar-nav');
    if (!nav) return;
    const cfg = App.estado.config_modulo;
    if (!cfg) return;

    nav.innerHTML = cfg.sidebar.map(grupo => `
      <div class="nav-group">
        <div class="nav-group-label">${grupo.grupo}</div>
        ${grupo.itens.map(item => this.renderItem(item)).join('')}
      </div>
    `).join('');
  },

  renderItem(item) {
    const icone = ICONS[item.icone] || ICONS.circle;
    const badge = item.badge ? `<span class="nav-item-badge">${item.badge}</span>` : '';
    const arrow  = item.sub ? `<span class="nav-item-arrow">${ICONS['chevron-right']}</span>` : '';
    const sub = item.sub ? `
      <div class="nav-sub" id="sub-${item.id}">
        ${item.sub.map(s => `
          <div class="nav-sub-item" onclick="navegarPara('${s.rota}')" data-rota="${s.rota}">
            ${s.label}
          </div>
        `).join('')}
      </div>` : '';

    return `
      <div>
        <div class="nav-item" id="nav-${item.id}" data-rota="${item.rota}"
          data-tooltip="${item.label}"
          onclick="${item.sub ? `Sidebar.toggleSub('${item.id}')` : `navegarPara('${item.rota}')`}">
          <span class="nav-item-icon">${icone}</span>
          <span class="nav-item-label">${item.label}</span>
          ${badge}
          ${arrow}
        </div>
        ${sub}
      </div>`;
  },

  toggleSub(id) {
    const sub = document.getElementById('sub-' + id);
    const item = document.getElementById('nav-' + id);
    if (!sub || !item) return;
    sub.classList.toggle('open');
    item.classList.toggle('open');
  },

  toggle() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      sidebar.classList.toggle('mobile-open');
      document.getElementById('sidebar-overlay').style.display =
        sidebar.classList.contains('mobile-open') ? 'block' : 'none';
    } else {
      sidebar.classList.toggle('mini');
      App.estado.sidebar_mini = sidebar.classList.contains('mini');
    }
  },

  fecharMobile() {
    const sidebar = document.getElementById('sidebar');
    sidebar?.classList.remove('mobile-open');
    document.getElementById('sidebar-overlay').style.display = 'none';
  },

  setActive(rota) {
    document.querySelectorAll('.nav-item, .nav-sub-item').forEach(el => el.classList.remove('active'));
    document.querySelector(`[data-rota="${rota}"]`)?.classList.add('active');
  }
};

/* ============================================================
   12. DASHBOARD
   ============================================================ */
const Dashboard = {
  render() {
    const cfg = App.estado.config_modulo;
    const content = document.getElementById('main-content');
    if (!content || !cfg) return;

    document.getElementById('breadcrumb-current').textContent = 'Dashboard';
    Sidebar.setActive('dashboard');

    const kpisHtml = cfg.kpis.map(k => `
      <div class="kpi-card" style="--kpi-color:${k.cor}">
        <div class="kpi-header">
          <div class="kpi-icon">${KPI_ICONS[k.icone] || KPI_ICONS["chart-kpi"]}</div>
          ${k.tipo ? `<span class="kpi-trend ${k.tipo}">${k.tipo === 'up' ? '↑' : '↓'} ${k.trend}</span>` : ''}
        </div>
        <div class="kpi-value">${k.valor}</div>
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-footer">Actualizado agora</div>
      </div>
    `).join('');

    // Tabela de preview da entidade principal
    const chave_tabela = Object.keys(cfg.tabelas || {})[0];
    const tabela_cfg = cfg.tabelas?.[chave_tabela];

    content.innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="page-title">Dashboard ${cfg.nome}</h1>
          <p class="page-subtitle">Resumo e indicadores — ${new Date().toLocaleDateString('pt-AO', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary btn-sm" onclick="acaoComLoading('Actualizando dados...', () => Dashboard.render())">
            <span class="btn-label">↻ Actualizar</span>
          </button>
          <button class="btn btn-primary" onclick="abrirNovoRegisto()">
            <span class="btn-label">${ICONS.plus} ${cfg.labels.acao_principal}</span>
          </button>
        </div>
      </div>

      <!-- KPIs -->
      <div class="kpi-grid">${kpisHtml}</div>

      <!-- Gráficos e tabela -->
      <div class="dash-grid">
        <div class="card span-2">
          <div class="card-header">
            <h3 class="card-title">${ICONS['bar-chart']} Actividade — Últimos 7 dias</h3>
            <div class="card-actions">
              <button class="btn btn-ghost btn-sm"><span class="btn-label">Exportar</span></button>
            </div>
          </div>
          <div class="card-body">
            <div class="chart-wrap"><canvas id="chart-main"></canvas></div>
          </div>
        </div>
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${ICONS.activity} Distribuição</h3>
          </div>
          <div class="card-body">
            <div class="chart-wrap" style="height:200px"><canvas id="chart-pie"></canvas></div>
          </div>
        </div>
      </div>

      <!-- Tabela de entidades recentes -->
      <div class="mb-24">
        <div class="page-header" style="margin-bottom:16px">
          <h2 style="font-size:1rem;font-weight:700">${cfg.labels.entidades} Recentes</h2>
          <button class="btn btn-ghost btn-sm" onclick="navegarPara('${chave_tabela}')">
            <span class="btn-label">Ver todos →</span>
          </button>
        </div>
        ${tabela_cfg ? UI.renderTabela(tabela_cfg) : ''}
      </div>
    `;

    // Inicializar gráficos
    this.initCharts(cfg);
  },

  initCharts(cfg) {
    if (typeof Chart === 'undefined') return;

    const barCtx = document.getElementById('chart-main')?.getContext('2d');
    const pieCtx = document.getElementById('chart-pie')?.getContext('2d');
    const cor = getComputedStyle(document.documentElement).getPropertyValue('--clr-primary').trim() || '#00B894';

    if (barCtx) {
      new Chart(barCtx, {
        type: 'bar',
        data: {
          labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
          datasets: [{
            label: cfg.labels.entidades,
            data: [65, 78, 45, 92, 88, 34, 21],
            backgroundColor: cor + '99',
            borderColor: cor,
            borderWidth: 1,
            borderRadius: 6,
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#A8A49E', font: { family: "'Sora', sans-serif" } } } },
          scales: {
            x: { ticks: { color: '#6B6762' }, grid: { color: 'rgba(255,255,255,0.04)' } },
            y: { ticks: { color: '#6B6762' }, grid: { color: 'rgba(255,255,255,0.04)' } }
          }
        }
      });
    }

    if (pieCtx) {
      new Chart(pieCtx, {
        type: 'doughnut',
        data: {
          labels: cfg.kpis.slice(0, 4).map(k => k.label),
          datasets: [{
            data: cfg.kpis.slice(0, 4).map(k => typeof k.valor === 'string' ? parseInt(k.valor) : k.valor),
            backgroundColor: cfg.kpis.slice(0, 4).map(k => k.cor + 'CC'),
            borderColor: cfg.kpis.slice(0, 4).map(k => k.cor),
            borderWidth: 1,
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: '65%',
          plugins: { legend: { position: 'bottom', labels: { color: '#A8A49E', font: { family: "'Sora', sans-serif" }, padding: 12, boxWidth: 12 } } }
        }
      });
    }
  }
};

/* ============================================================
   13. NAVEGAÇÃO DINÂMICA
   ============================================================ */
function navegarPara(rota) {
  const cfg = App.estado.config_modulo;
  const content = document.getElementById('main-content');
  if (!content || !cfg) return;

  Sidebar.setActive(rota);
  Sidebar.fecharMobile();

  if (rota === 'dashboard') { Dashboard.render(); return; }

  // Atualizar breadcrumb
  const nome_rota = rota.charAt(0).toUpperCase() + rota.slice(1);
  document.getElementById('breadcrumb-current').textContent = nome_rota;

  // Verificar se há tabela para esta rota
  const tabela =
    cfg.tabelas?.[rota];

  if (tabela) {
    // Há tabela configurada — renderizar lista
    const form_cfg = cfg.formularios?.[rota];
    content.innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="page-title">${tabela.titulo || nome_rota}</h1>
          <p class="page-subtitle">Gestão e visualização de registos</p>
        </div>
        <div class="page-actions">
          ${form_cfg ? `
          <button class="btn btn-primary" onclick="abrirFormulario('${rota}')">
            <span class="btn-label">${ICONS.plus} Novo Registo</span>
          </button>` : ''}
        </div>
      </div>
      ${UI.renderTabela(tabela)}
    `;
  } else {
    // Sem tabela — renderizar página genérica
    const form_cfg = cfg.formularios?.[rota];
    content.innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="page-title">${nome_rota}</h1>
          <p class="page-subtitle">Módulo ${cfg.nome}</p>
        </div>
        <div class="page-actions">
          ${form_cfg ? `
          <button class="btn btn-primary" onclick="abrirFormulario('${rota}')">
            <span class="btn-label">${ICONS.plus} Novo Registo</span>
          </button>` : ''}
        </div>
      </div>
      ${form_cfg ? `
      <div class="card" style="max-width:860px">
        <div class="card-header">
          <h3 class="card-title">${ICONS['file-text']} ${form_cfg.titulo}</h3>
        </div>
        <div class="card-body">
          ${UI.renderFormulario(form_cfg, 'form-' + rota)}
          <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:24px;padding-top:20px;border-top:1px solid var(--clr-border)">
            <button class="btn btn-ghost" onclick="navegarPara('dashboard')">Cancelar</button>
            <button class="btn btn-primary" onclick="guardarFormulario('${rota}')">
              <span class="btn-label">${ICONS.check} Guardar Registo</span>
            </button>
          </div>
        </div>
      </div>` : `
      <div class="card">
        <div class="card-body" style="text-align:center;padding:48px;color:var(--clr-text-3)">
          <div style="margin-bottom:12px;opacity:0.35;color:var(--clr-primary)">${ICONS.monitor}</div>
          <div style="font-size:1rem;font-weight:600;color:var(--clr-text-2)">Secção em Desenvolvimento</div>
          <div style="font-size:0.84rem;margin-top:8px">${nome_rota} — módulo ${cfg.nome}</div>
        </div>
      </div>`}
    `;
    // Inicializar validação em tempo real para campos do form inline
    if (form_cfg) iniciarValidacaoInline('form-' + rota);
  }
}

/* ============================================================
   14. ACÇÕES GLOBAIS — FUNÇÕES AUXILIARES
   ============================================================ */

// Função mãe: loading + ação + diálogo sucesso
async function acaoComLoading(mensagem, fn) {
  Loading.mostrar(mensagem || 'Processando...');
  await delay(600);
  try {
    const resultado = await fn();
    Loading.ocultar();
    return resultado;
  } catch (err) {
    Loading.ocultar();
    UI.dialog('error', 'Erro', err.message || 'Ocorreu um erro inesperado.');
    return null;
  }
}

// Abrir formulário de novo registo num modal
function abrirFormulario(rota) {
  const cfg = App.estado.config_modulo;
  const form_cfg = cfg?.formularios?.[rota];
  if (!form_cfg) {
    UI.toast('warning', 'Atenção', 'Formulário não configurado para esta secção.');
    return;
  }

  acaoComLoading('Carregando formulário...', () => {
    const footer = `
      <div class="modal-footer">
        <button class="btn btn-ghost" onclick="UI.fecharModal()">Cancelar</button>
        <button class="btn btn-primary" onclick="guardarFormulario('${rota}', true)">
          <span class="btn-label">${ICONS.check} Guardar</span>
        </button>
      </div>`;
    UI.abrirModal(form_cfg.titulo, UI.renderFormulario(form_cfg, 'form-modal-' + rota), { tamanho: 'modal-lg', footer });
    iniciarValidacaoInline('form-modal-' + rota);
  });
}

// Guardar dados do formulário
async function guardarFormulario(rota, fecharModal = false) {
  const formId = fecharModal ? ('form-modal-' + rota) : ('form-' + rota);
  if (!UI.validarFormulario(formId)) {
    UI.toast('warning', 'Campos em falta', 'Preencha todos os campos obrigatórios.');
    return;
  }
  const dados = UI.getFormData(formId);
  dados.modulo = App.estado.modulo_ativo;
  dados.tipo   = rota;

  await acaoComLoading('Guardando registo...', async () => {
    await DB.salvar('entidades', dados);
    await Sync.adicionarFila('create', rota, dados);
  });

  if (fecharModal) UI.fecharModal();

  UI.dialog('success', 'Registo Guardado!', 'O registo foi guardado com sucesso.', () => {
    navegarPara(rota);
  });
}

// Abrir novo registo (atalho do dashboard)
function abrirNovoRegisto() {
  const cfg = App.estado.config_modulo;
  // Determinar a rota principal com formulário
  const primeiraRota = cfg?.sidebar?.[0]?.itens?.find(i => cfg.formularios?.[i.rota])?.rota;
  if (primeiraRota) {
    abrirFormulario(primeiraRota);
  } else {
    UI.toast('info', 'Info', 'Seleccione uma secção para criar um novo registo.');
  }
}

// Ver detalhes de um registo
function verRegisto(id) {
  acaoComLoading('Carregando detalhes...', async () => {
    const registo = await DB.obter('entidades', id);
    if (!registo) {
      // Mostrar dados exemplo
      UI.abrirModal('Detalhes do Registo', `
        <div style="color:var(--clr-text-2);font-size:0.88rem">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div><span style="color:var(--clr-text-3)">ID:</span> ${id}</div>
            <div><span style="color:var(--clr-text-3)">Estado:</span> <span class="badge badge-success">Activo</span></div>
          </div>
          <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--clr-border);color:var(--clr-text-3);font-size:0.82rem;text-align:center">
            Registo de demonstração. Dados reais serão exibidos após sincronização.
          </div>
        </div>`, { tamanho: '' });
      return;
    }
    const linhas = Object.entries(registo)
      .filter(([k]) => !['uuid','criado_em','atualizado_em'].includes(k))
      .map(([k, v]) => `<div style="display:flex;gap:12px;padding:8px 0;border-bottom:1px solid var(--clr-border)">
        <span style="color:var(--clr-text-3);min-width:140px;font-size:0.82rem">${k}</span>
        <span style="font-size:0.88rem">${v || '-'}</span>
      </div>`).join('');
    UI.abrirModal('Detalhes do Registo', `<div style="font-size:0.88rem">${linhas}</div>`);
  });
}

// Editar registo
function editarRegisto(id) {
  acaoComLoading('Carregando para edição...', async () => {
    const registo = await DB.obter('entidades', id);
    const cfg = App.estado.config_modulo;
    const form_cfg = cfg?.formularios?.[registo?.tipo || 'pacientes'];
    if (!form_cfg) { UI.toast('info', 'Info', 'Formulário de edição não disponível.'); return; }

    const footer = `
      <div class="modal-footer">
        <button class="btn btn-ghost" onclick="UI.fecharModal()">Cancelar</button>
        <button class="btn btn-primary" onclick="atualizarRegisto('${id}')">
          <span class="btn-label">${ICONS.check} Actualizar</span>
        </button>
      </div>`;
    UI.abrirModal('Editar Registo', UI.renderFormulario(form_cfg, 'form-edit-' + id), { tamanho: 'modal-lg', footer });

    // Preencher campos com dados existentes
    if (registo) {
      setTimeout(() => {
        Object.entries(registo).forEach(([k, v]) => {
          const el = document.getElementById(k) || document.querySelector(`[name="${k}"]`);
          if (el) el.value = v;
        });
      }, 50);
    }
  });
}

// Atualizar registo existente
async function atualizarRegisto(id) {
  const formId = 'form-edit-' + id;
  if (!UI.validarFormulario(formId)) {
    UI.toast('warning', 'Campos em falta', 'Preencha todos os campos obrigatórios.');
    return;
  }
  const dados = UI.getFormData(formId);
  dados.uuid = id;
  dados.modulo = App.estado.modulo_ativo;

  await acaoComLoading('Actualizando registo...', async () => {
    await DB.salvar('entidades', dados);
    await Sync.adicionarFila('update', dados.tipo || 'entidade', dados);
  });

  UI.fecharModal();
  UI.dialog('success', 'Registo Actualizado!', 'As alterações foram guardadas com sucesso.', () => {
    if (App.estado.secao_ativa && App.estado.secao_ativa !== 'dashboard') {
      navegarPara(App.estado.secao_ativa);
    }
  });
}

// Confirmar apagar
function confirmarApagar(id) {
  UI.abrirModal('Confirmar Eliminação',
    `<div style="text-align:center;padding:8px 0">
      <div class="modal-emoji-icon">${ICONS["alert-triangle"]}</div>
      <p style="color:var(--clr-text-2)">Tem a certeza que pretende eliminar este registo?<br>
      <strong style="color:var(--clr-danger)">Esta acção não pode ser revertida.</strong></p>
    </div>`,
    {
      footer: `<div class="modal-footer">
        <button class="btn btn-ghost" onclick="UI.fecharModal()">Cancelar</button>
        <button class="btn btn-danger" onclick="apagarRegisto('${id}')">
          <span class="btn-label">${ICONS.trash} Eliminar</span>
        </button>
      </div>`
    }
  );
}

async function apagarRegisto(id) {
  await acaoComLoading('Eliminando registo...', async () => {
    await DB.apagar('entidades', id);
    await Sync.adicionarFila('delete', 'entidade', { uuid: id });
  });
  UI.fecharModal();
  UI.toast('success', 'Eliminado', 'Registo eliminado com sucesso.');
  // Re-renderizar a tabela actual
  const rota = App.estado.secao_ativa;
  if (rota && rota !== 'dashboard') navegarPara(rota);
}

// Abrir perfil do utilizador
function abrirPerfil() {
  const user = App.estado.utilizador;
  if (!user) return;
  UI.abrirModal('Meu Perfil', `
    <div style="display:flex;flex-direction:column;align-items:center;gap:16px;padding:8px 0">
      <div style="width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,var(--clr-primary),var(--clr-primary-dark));display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:700;color:#fff">
        ${initials(user.nome || 'AD')}
      </div>
      <div style="text-align:center">
        <div style="font-size:1.1rem;font-weight:700">${user.nome || 'Administrador'}</div>
        <div style="font-size:0.82rem;color:var(--clr-text-3);margin-top:4px">${user.email || ''}</div>
        <div style="margin-top:8px"><span class="badge badge-primary">${(user.permissoes || ['admin']).join(', ')}</span></div>
      </div>
      <div style="width:100%;border-top:1px solid var(--clr-border);padding-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:0.84rem">
        <div><span style="color:var(--clr-text-3)">Módulo activo:</span><br><strong>${App.estado.config_modulo?.nome || '-'}</strong></div>
        <div><span style="color:var(--clr-text-3)">Utilizador:</span><br><strong>${user.username || '-'}</strong></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="UI.fecharModal()">Fechar</button>
      <button class="btn btn-danger btn-sm" onclick="UI.fecharModal();App.logout()">
        <span class="btn-label">${ICONS['log-out']} Sair</span>
      </button>
    </div>
  `);
}

// Simular exportação
function simularExport(tipo) {
  UI.dialog('success', `Exportação ${tipo}`, `O ficheiro ${tipo} foi gerado com sucesso e está pronto para download.`);
}

// Toggles de dropdown
function toggleNotif() {
  document.getElementById('notif-panel')?.classList.toggle('open');
  document.getElementById('user-menu')?.classList.remove('open');
}
function toggleUserMenu() {
  document.getElementById('user-menu')?.classList.toggle('open');
  document.getElementById('notif-panel')?.classList.remove('open');
}

// Iniciais do utilizador
function initials(nome) {
  if (!nome) return 'AD';
  const parts = nome.trim().split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

// Delay utilitário
function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// Validação em tempo real
function iniciarValidacaoInline(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll('[required]').forEach(el => {
    el.addEventListener('input', () => {
      if (el.value.trim()) {
        el.classList.remove('error');
        const err = document.getElementById('err-' + el.name);
        if (err) err.classList.remove('show');
      }
    });
  });
}

/* ============================================================
   15. SINCRONIZAÇÃO (SYNC QUEUE)
   ============================================================ */
const Sync = {
  async adicionarFila(operacao, tipo, dados) {
    try {
      await DB.salvar('sync_queue', {
        uuid:      DB.uuid(),
        operacao,
        tipo,
        dados:     JSON.stringify(dados),
        criado_em: new Date().toISOString(),
        estado:    'pendente'
      });
    } catch (e) { /* silencioso */ }
  },

  async sincronizar() {
    const empresa = App.estado.empresa;
    if (!empresa?.api_url || !navigator.onLine) return;

    const fila = await DB.listar('sync_queue');
    const pendentes = fila.filter(i => i.estado === 'pendente');

    for (const item of pendentes) {
      try {
        const resp = await fetch(`${empresa.api_url}/${item.tipo}`, {
          method:  item.operacao === 'create' ? 'POST' : item.operacao === 'update' ? 'PUT' : 'DELETE',
          headers: {
            'Content-Type':  'application/json',
            'Authorization': `Bearer ${empresa.api_key || ''}`,
            'X-System':      'BANDULA'
          },
          body: JSON.stringify(JSON.parse(item.dados))
        });
        if (resp.ok) {
          item.estado = 'sincronizado';
          item.sincronizado_em = new Date().toISOString();
          await DB.salvar('sync_queue', item);
        }
      } catch (e) { /* sem rede ou servidor inactivo */ }
    }
  },

  // Tentar sincronizar periodicamente (a cada 5 min)
  iniciarAuto() {
    setInterval(() => this.sincronizar(), 5 * 60 * 1000);
    // Sincronizar quando a rede voltar
    window.addEventListener('online', () => {
      UI.toast('info', 'Online', 'Ligação restabelecida. Sincronizando dados...');
      this.sincronizar();
    });
    window.addEventListener('offline', () => {
      UI.toast('warning', 'Offline', 'Sem ligação à internet. Os dados serão guardados localmente.');
    });
  }
};

/* ============================================================
   16. SERVICE WORKER — PWA OFFLINE
   ============================================================ */
function registarServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(() => console.log('[BANDULA] Service Worker registado.'))
      .catch(() => { /* sw.js não encontrado em dev — ignorar */ });
  }
}

/* ============================================================
   17. PESQUISA GLOBAL
   ============================================================ */
function iniciarPesquisaGlobal() {
  const input = document.getElementById('global-search');
  if (!input) return;
  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(async () => {
      const termo = input.value.trim().toLowerCase();
      if (!termo || termo.length < 2) return;
      const resultados = await DB.listar('entidades', { modulo: App.estado.modulo_ativo });
      const encontrados = resultados.filter(r =>
        JSON.stringify(r).toLowerCase().includes(termo)
      );
      if (encontrados.length > 0) {
        UI.toast('info', `${encontrados.length} resultado(s)`, `Encontrado(s) para "${termo}"`);
      }
    }, 400);
  });
}

/* ============================================================
   18. SECÇÕES ESPECIAIS — CONFIGURAÇÕES E RELATÓRIOS
   ============================================================ */
function renderConfiguracoes() {
  const cfg = App.estado.config_modulo;
  const empresa = App.estado.empresa;
  const content = document.getElementById('main-content');
  if (!content) return;

  document.getElementById('breadcrumb-current').textContent = 'Configurações';
  Sidebar.setActive('configuracoes');

  content.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">Configurações</h1>
        <p class="page-subtitle">Gerir configurações do sistema e do módulo</p>
      </div>
    </div>
    <div class="dash-grid" style="grid-template-columns:1fr 1fr">

      <!-- Informações da Empresa -->
      <div class="card">
        <div class="card-header"><h3 class="card-title">${ICONS.home} Dados da Instituição</h3></div>
        <div class="card-body" style="font-size:0.88rem;line-height:2;color:var(--clr-text-2)">
          ${empresa ? `
            <div><strong>Nome:</strong> ${empresa.nome}</div>
            <div><strong>NIF:</strong> ${empresa.nif}</div>
            <div><strong>Telefone:</strong> ${empresa.telefone || '—'}</div>
            <div><strong>Email:</strong> ${empresa.email || '—'}</div>
            <div><strong>Morada:</strong> ${empresa.morada || '—'}</div>
            <div><strong>API URL:</strong> <span class="badge badge-info">${empresa.api_url || 'Não configurada'}</span></div>
          ` : '<p>Sem dados de empresa.</p>'}
          <button class="btn btn-secondary btn-sm" style="margin-top:12px" onclick="acaoComLoading('Carregando...', () => editarEmpresa())">
            <span class="btn-label">${ICONS.edit} Editar</span>
          </button>
        </div>
      </div>

      <!-- Módulo activo -->
      <div class="card">
        <div class="card-header"><h3 class="card-title">${ICONS.settings} Módulo Activo</h3></div>
        <div class="card-body" style="font-size:0.88rem;line-height:2;color:var(--clr-text-2)">
          <div class="module-active-icon">${getModuleIcon(cfg?.icone)}</div>
          <div><strong>Módulo:</strong> ${cfg?.nome || '—'}</div>
          <div><strong>Entidade principal:</strong> ${cfg?.labels?.entidade_principal || '—'}</div>
          <div><strong>Endpoint:</strong> <code style="font-family:var(--font-mono);font-size:0.78rem;background:var(--clr-bg3);padding:2px 6px;border-radius:4px">${cfg?.api_endpoint || '—'}</code></div>
          <button class="btn btn-ghost btn-sm" style="margin-top:12px" onclick="App.irPara('module-select')">
            <span class="btn-label">←Trocar Módulo</span>
          </button>
        </div>
      </div>

      <!-- Utilizadores -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${ICONS.users} Utilizadores</h3>
          <button class="btn btn-primary btn-sm" onclick="abrirNovoUtilizador()">
            <span class="btn-label">${ICONS.plus} Novo</span>
          </button>
        </div>
        <div class="card-body" id="lista-utilizadores">
          <div style="color:var(--clr-text-3);font-size:0.84rem">A carregar...</div>
        </div>
      </div>

      <!-- Sistema -->
      <div class="card">
        <div class="card-header"><h3 class="card-title">${ICONS.activity} Estado do Sistema</h3></div>
        <div class="card-body" style="font-size:0.84rem;line-height:2;color:var(--clr-text-2)">
          <div>${ICONS['check-circle']} <strong>Base de dados:</strong> IndexedDB (Local)</div>
          <div>${navigator.onLine ? ICONS['check-circle'] : ICONS['alert-circle']} <strong>Ligação:</strong> ${navigator.onLine ? 'Online' : 'Offline'}</div>
          <div>${ICONS.package} <strong>Versão:</strong> BANDULA v1.0.0</div>
          <div>${ICONS.archive} <strong>Modo:</strong> Offline-first</div>
          <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-secondary btn-sm" onclick="acaoComLoading('Sincronizando...', () => Sync.sincronizar())">
              <span class="btn-label">${ICONS.refresh} Sincronizar</span>
            </button>
            <button class="btn btn-danger btn-sm" onclick="confirmarLimparDados()">
              <span class="btn-label">${ICONS.trash} Limpar Dados</span>
            </button>
          </div>
        </div>
      </div>

    </div>
  `;

  // Carregar utilizadores de forma assíncrona
  DB.listar('utilizadores').then(users => {
    const el = document.getElementById('lista-utilizadores');
    if (!el) return;
    if (!users.length) { el.innerHTML = '<p style="color:var(--clr-text-3);font-size:0.84rem">Nenhum utilizador encontrado.</p>'; return; }
    el.innerHTML = users.map(u => `
      <div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--clr-border)">
        <div style="width:32px;height:32px;border-radius:50%;background:rgba(var(--clr-primary-rgb),0.2);display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:700;color:var(--clr-primary)">${initials(u.nome)}</div>
        <div style="flex:1">
          <div style="font-size:0.86rem;font-weight:600">${u.nome}</div>
          <div style="font-size:0.76rem;color:var(--clr-text-3)">${u.username} • ${(u.permissoes||['admin']).join(', ')}</div>
        </div>
        <span class="badge badge-success">Activo</span>
      </div>
    `).join('');
  });
}

function editarEmpresa() {
  const empresa = App.estado.empresa;
  if (!empresa) return;
  UI.abrirModal('Editar Dados da Instituição', `
    <div style="font-size:0.88rem;line-height:2.2;color:var(--clr-text-2)">
      <div class="form-group">
        <label class="form-label">Nome da Instituição</label>
        <div class="input-wrap">${ICONS.home}<input type="text" class="form-control" id="edit_emp_nome" value="${empresa.nome || ''}"></div>
      </div>
      <div class="form-group">
        <label class="form-label">NIF</label>
        <div class="input-wrap">${ICONS.hash}<input type="text" class="form-control" id="edit_emp_nif" value="${empresa.nif || ''}" placeholder="Ex: 5000000000"></div>
      </div>
      <div class="form-group">
        <label class="form-label">Telefone</label>
        <div class="input-wrap">${ICONS.phone}<input type="tel" class="form-control" id="edit_emp_tel" value="${empresa.telefone || ''}"></div>
      </div>
      <div class="form-group">
        <label class="form-label">Logo da Instituição</label>
        <input type="file" accept="image/*" class="form-control" id="edit_emp_logo" onchange="previewLogoEmpresa(this)" style="padding:6px">
        <div id="logo-preview" style="margin-top:8px">${empresa.logo ? `<img src="${empresa.logo}" style="max-height:60px;border-radius:6px;border:1px solid var(--clr-border)">` : '<span style="color:var(--clr-text-3);font-size:0.8rem">Nenhum logo carregado</span>'}</div>
      </div>
      <div class="form-group">
        <label class="form-label">URL API REST</label>
        <div class="input-wrap">${ICONS.globe}<input type="url" class="form-control" id="edit_emp_api" value="${empresa.api_url || ''}"></div>
      </div>
      <div class="form-group">
        <label class="form-label">API Key</label>
        <div class="input-wrap">${ICONS.lock}<input type="text" class="form-control" id="edit_emp_apikey" value="${empresa.api_key || ''}"></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="UI.fecharModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="guardarEdicaoEmpresa()">
        <span class="btn-label">${ICONS.check} Guardar</span>
      </button>
    </div>
  `);
}

async function guardarEdicaoEmpresa() {
  // === GUARDAR DADOS DA EMPRESA COM LOGO ===
  const empresa = App.estado.empresa;
  empresa.nome     = document.getElementById('edit_emp_nome')?.value || empresa.nome;
  empresa.nif      = document.getElementById('edit_emp_nif')?.value  || empresa.nif;
  empresa.telefone = document.getElementById('edit_emp_tel')?.value  || empresa.telefone;
  empresa.api_url  = document.getElementById('edit_emp_api')?.value  || empresa.api_url;
  empresa.api_key  = document.getElementById('edit_emp_apikey')?.value || empresa.api_key;
  
  // Processar logo se foi selecionado novo ficheiro
  const fileInput = document.getElementById('edit_emp_logo');
  if (fileInput?.files?.[0]) {
    const file = fileInput.files[0];
    empresa.logo = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result);
      reader.readAsDataURL(file);
    });
  }

  await acaoComLoading('Guardando...', async () => {
    await DB.setConfig('empresa', empresa);
    App.estado.empresa = empresa;
  });
  UI.fecharModal();
  UI.dialog('success', 'Dados Actualizados', 'As informações da instituição foram guardadas.', () => location.reload());
}
function previewLogoEmpresa(input) {
  // === PREVIEW DO LOGO ANTES DE GUARDAR ===
  const file = input.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('logo-preview').innerHTML = `<img src="${e.target.result}" style="max-height:60px;border-radius:6px;border:1px solid var(--clr-border)">`;
  };
  reader.readAsDataURL(file);
}

