/**
 * Gestor de Gráficas con Actualización Automática
 * Integrado con DataManager para sincronización en tiempo real
 */

class ChartManager {
  constructor() {
    this.charts = new Map();
    this.chartConfigs = new Map();
    this.isInitialized = false;
    
    // Esperar a que DataManager esté disponible
    this.waitForDataManager().then(() => {
      this.setupEventListeners();
      this.isInitialized = true;
      console.log('✅ ChartManager inicializado y conectado con DataManager');
    });
  }

  /**
   * Esperar a que DataManager esté disponible
   */
  async waitForDataManager() {
    return new Promise((resolve) => {
      const checkDataManager = () => {
        if (window.dataManager) {
          resolve();
        } else {
          setTimeout(checkDataManager, 100);
        }
      };
      checkDataManager();
    });
  }

  /**
   * Configurar listeners para actualizaciones automáticas
   */
  setupEventListeners() {
    // Escuchar cambios en los datos
    window.dataManager.onDataChange((event) => {
      console.log('📊 Actualizando gráficas por cambio de datos:', event.detail.type);
      this.updateAllCharts(event.detail.estadisticas);
    });

    // Escuchar evento manual de actualización
    document.addEventListener('updateCharts', (event) => {
      console.log('🔄 Actualización manual de gráficas solicitada');
      this.updateAllCharts(event.detail);
    });
  }

  // ==================== CONFIGURACIONES DE GRÁFICAS ====================

  /**
   * Configuración para gráfica de rendimiento por período (Chart.js)
   */
  getRendimientoPeriodoConfig(estadisticas) {
    return {
      type: 'line',
      data: {
        labels: estadisticas.periodos.map(p => `${p.periodo}° Período`),
        datasets: [{
          label: 'Promedio General',
          data: estadisticas.periodos.map(p => p.promedio),
          borderColor: '#0d6efd',
          backgroundColor: 'rgba(13, 110, 253, 0.1)',
          tension: 0.4,
          fill: true
        }, {
          label: 'Meta Institucional',
          data: [4.0, 4.0, 4.0, 4.0],
          borderColor: '#198754',
          borderDash: [5, 5],
          fill: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Evolución del Rendimiento Académico'
          },
          legend: {
            display: true,
            position: 'top'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 5,
            ticks: {
              stepSize: 0.5
            }
          }
        },
        animation: {
          duration: 1000,
          easing: 'easeInOutQuart'
        }
      }
    };
  }

  /**
   * Configuración para gráfica de distribución de notas (Chart.js)
   */
  getDistribucionNotasConfig(estadisticas) {
    const dist = estadisticas.distribucion;
    return {
      type: 'doughnut',
      data: {
        labels: [
          'Excelente (4.5-5.0)', 
          'Bueno (4.0-4.4)', 
          'Regular (3.5-3.9)', 
          'Bajo (3.0-3.4)', 
          'Reprobado (<3.0)'
        ],
        datasets: [{
          data: [dist.excelente, dist.bueno, dist.regular, dist.bajo, dist.reprobado],
          backgroundColor: [
            '#198754',  // Verde - Excelente
            '#0d6efd',  // Azul - Bueno
            '#ffc107',  // Amarillo - Regular
            '#fd7e14',  // Naranja - Bajo
            '#dc3545'   // Rojo - Reprobado
          ],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((context.parsed / total) * 100).toFixed(1);
                return `${context.label}: ${context.parsed} (${percentage}%)`;
              }
            }
          }
        },
        animation: {
          animateRotate: true,
          duration: 1500
        }
      }
    };
  }

  /**
   * Configuración para gráfica de ventas ApexCharts (index.html)
   */
  getSalesChartConfig(estadisticas) {
    console.log('📈 Configurando gráfica principal con estadísticas:', estadisticas);
    
    // Convertir datos de notas para la gráfica principal
    const promediosPorPeriodo = estadisticas.periodos.map(p => p.promedio);
    
    console.log('📊 Datos para gráfica principal:', {
      periodos: estadisticas.periodos,
      promediosPorPeriodo: promediosPorPeriodo
    });
    
    return {
      series: [
        {
          name: 'Promedio de Notas',
          data: promediosPorPeriodo,
        },
        {
          name: 'Meta Institucional (4.0)',
          data: [4.0, 4.0, 4.0, 4.0],
        },
      ],
      chart: {
        height: 280,
        type: 'area',
        toolbar: {
          show: false,
        },
      },
      legend: {
        show: true,
        position: 'top'
      },
      colors: ['#0d6efd', '#28a745'],
      dataLabels: {
        enabled: true,
        formatter: function (val) {
          return val.toFixed(1);
        }
      },
      stroke: {
        curve: 'smooth',
        width: 3
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.3,
        }
      },
      xaxis: {
        categories: ['1° Período', '2° Período', '3° Período', '4° Período'],
        title: {
          text: 'Períodos Académicos'
        }
      },
      yaxis: {
        min: 0,
        max: 5,
        title: {
          text: 'Promedio de Calificaciones'
        },
        labels: {
          formatter: function (val) {
            return val.toFixed(1);
          }
        }
      },
      tooltip: {
        y: {
          formatter: function (val) {
            return `Promedio: ${val.toFixed(2)}`;
          }
        },
      },
      title: {
        text: 'Evolución del Rendimiento Académico',
        align: 'center',
        style: {
          fontSize: '16px',
          fontWeight: 'bold'
        }
      }
    };
  }

  // ==================== GESTIÓN DE GRÁFICAS ====================

  /**
   * Crear gráfica Chart.js
   */
  createChartJS(canvasId, config, chartKey) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
      console.warn(`⚠️ Canvas ${canvasId} no encontrado`);
      return null;
    }

    const ctx = canvas.getContext('2d');
    
    // Destruir gráfica existente si existe
    if (this.charts.has(chartKey)) {
      this.charts.get(chartKey).destroy();
    }

    // Crear nueva gráfica
    const chart = new Chart(ctx, config);
    this.charts.set(chartKey, chart);
    this.chartConfigs.set(chartKey, { type: 'chartjs', canvasId, configMethod: config });
    
    console.log(`📈 Gráfica Chart.js creada: ${chartKey}`);
    return chart;
  }

  /**
   * Crear gráfica ApexCharts
   */
  createApexChart(elementId, config, chartKey) {
    console.log(`🎨 Creando gráfica ApexCharts: ${chartKey} en ${elementId}`);
    
    const element = document.querySelector(elementId);
    if (!element) {
      console.error(`❌ Elemento ${elementId} no encontrado`);
      return null;
    }

    console.log('✅ Elemento encontrado, verificando ApexCharts...');
    
    if (typeof ApexCharts === 'undefined') {
      console.error('❌ ApexCharts no está cargado');
      return null;
    }

    console.log('✅ ApexCharts disponible, creando gráfica...');
    console.log('📊 Configuración de la gráfica:', config);

    // Destruir gráfica existente si existe
    if (this.charts.has(chartKey)) {
      console.log(`🗑️ Destruyendo gráfica existente: ${chartKey}`);
      this.charts.get(chartKey).destroy();
    }

    try {
      // Crear nueva gráfica
      const chart = new ApexCharts(element, config);
      chart.render();
      
      this.charts.set(chartKey, chart);
      this.chartConfigs.set(chartKey, { type: 'apex', elementId, configMethod: config });
      
      console.log(`✅ Gráfica ApexCharts creada exitosamente: ${chartKey}`);
      return chart;
      
    } catch (error) {
      console.error(`❌ Error creando gráfica ${chartKey}:`, error);
      return null;
    }
  }

  /**
   * Actualizar gráfica específica
   */
  updateChart(chartKey, newConfig) {
    const chart = this.charts.get(chartKey);
    const configInfo = this.chartConfigs.get(chartKey);
    
    if (!chart || !configInfo) {
      console.warn(`⚠️ Gráfica ${chartKey} no encontrada para actualizar`);
      return;
    }

    try {
      if (configInfo.type === 'chartjs') {
        // Actualizar Chart.js
        chart.data = newConfig.data;
        chart.options = { ...chart.options, ...newConfig.options };
        chart.update('active');
        
      } else if (configInfo.type === 'apex') {
        // Actualizar ApexCharts
        chart.updateOptions(newConfig, true, true);
      }
      
      console.log(`🔄 Gráfica ${chartKey} actualizada`);
      
    } catch (error) {
      console.error(`❌ Error actualizando gráfica ${chartKey}:`, error);
    }
  }

  /**
   * Actualizar todas las gráficas
   */
  updateAllCharts(estadisticas) {
    if (!estadisticas) {
      estadisticas = window.dataManager?.getEstadisticas();
      if (!estadisticas) {
        console.warn('⚠️ No se pudieron obtener estadísticas para actualizar gráficas');
        return;
      }
    }

    console.log('🔄 Actualizando todas las gráficas con nuevas estadísticas');

    // Actualizar gráficas específicas si existen
    const updates = [
      {
        key: 'rendimiento-periodo',
        config: this.getRendimientoPeriodoConfig(estadisticas)
      },
      {
        key: 'distribucion-notas', 
        config: this.getDistribucionNotasConfig(estadisticas)
      },
      {
        key: 'sales-chart',
        config: this.getSalesChartConfig(estadisticas)
      }
    ];

    updates.forEach(({ key, config }) => {
      if (this.charts.has(key)) {
        this.updateChart(key, config);
      }
    });

    // Emitir evento personalizado para otras actualizaciones
    const event = new CustomEvent('chartsUpdated', {
      detail: { estadisticas, timestamp: Date.now() }
    });
    document.dispatchEvent(event);
  }

  // ==================== API PÚBLICA ====================

  /**
   * Inicializar gráficas en página de dashboard
   */
  initDashboardCharts() {
    if (!this.isInitialized) {
      setTimeout(() => this.initDashboardCharts(), 100);
      return;
    }

    const estadisticas = window.dataManager.getEstadisticas();
    
    // Gráfica de rendimiento por período
    this.createChartJS(
      'rendimientoPeriodo',
      this.getRendimientoPeriodoConfig(estadisticas),
      'rendimiento-periodo'
    );

    // Gráfica de distribución de notas
    this.createChartJS(
      'distribucionNotas',
      this.getDistribucionNotasConfig(estadisticas),
      'distribucion-notas'
    );

    console.log('📊 Gráficas de dashboard inicializadas');
  }

  /**
   * Inicializar gráficas en página principal (ApexCharts)
   */
  initMainCharts() {
    console.log('🎯 Iniciando gráficas principales...');
    
    if (!this.isInitialized) {
      console.log('⏳ ChartManager no inicializado, esperando...');
      setTimeout(() => this.initMainCharts(), 100);
      return;
    }

    if (!window.dataManager) {
      console.error('❌ DataManager no disponible para initMainCharts');
      return;
    }

    const estadisticas = window.dataManager.getEstadisticas();
    console.log('📊 Estadísticas obtenidas para gráficas principales:', estadisticas);
    
    // Verificar que el elemento de la gráfica existe
    const chartElement = document.querySelector('#graficaPromedio');
    if (!chartElement) {
      console.error('❌ Elemento #graficaPromedio no encontrado en el DOM');
      return;
    }
    
    console.log('✅ Elemento #graficaPromedio encontrado, creando gráfica...');
    
    // Gráfica principal de ventas (ahora basada en datos académicos)
    this.createApexChart(
      '#graficaPromedio',
      this.getSalesChartConfig(estadisticas),
      'sales-chart'
    );

    console.log('📈 Gráficas principales inicializadas');
  }

  /**
   * Obtener información de gráficas activas
   */
  getChartsInfo() {
    return {
      totalCharts: this.charts.size,
      chartKeys: Array.from(this.charts.keys()),
      isInitialized: this.isInitialized
    };
  }

  /**
   * Destruir todas las gráficas
   */
  destroyAllCharts() {
    this.charts.forEach((chart, key) => {
      try {
        chart.destroy();
        console.log(`🗑️ Gráfica ${key} destruida`);
      } catch (error) {
        console.error(`❌ Error destruyendo gráfica ${key}:`, error);
      }
    });
    
    this.charts.clear();
    this.chartConfigs.clear();
  }

  /**
   * Reinicializar todas las gráficas
   */
  reinitialize() {
    this.destroyAllCharts();
    
    // Detectar página actual y reinicializar gráficas apropiadas
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('dashboard.html')) {
      this.initDashboardCharts();
    } else if (currentPage.includes('index.html') || currentPage === '/') {
      this.initMainCharts();
    }
  }
}

// ==================== INSTANCIA GLOBAL ====================

// Crear instancia global del gestor de gráficas
window.chartManager = new ChartManager();

// ==================== API DE COMPATIBILIDAD ====================

/**
 * API simplificada para uso en páginas
 */
window.chartsAPI = {
  // Inicializar gráficas de dashboard
  initDashboard: () => window.chartManager.initDashboardCharts(),
  
  // Inicializar gráficas principales
  initMain: () => window.chartManager.initMainCharts(),
  
  // Actualizar manualmente
  update: () => window.chartManager.updateAllCharts(),
  
  // Obtener información
  info: () => window.chartManager.getChartsInfo(),
  
  // Reinicializar
  reinit: () => window.chartManager.reinitialize()
};

// ==================== AUTO-INICIALIZACIÓN ====================

// Auto-detectar página y inicializar gráficas apropiadas cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.toLowerCase();
  
  console.log('🔍 Página detectada:', currentPage);
  
  if (currentPage.includes('dashboard.html')) {
    console.log('📊 Inicializando gráficas de dashboard...');
    setTimeout(() => window.chartsAPI.initDashboard(), 500);
    
  } else if (currentPage.includes('index.html') || currentPage === '/' || currentPage === '') {
    console.log('📈 Inicializando gráficas principales...');
    setTimeout(() => window.chartsAPI.initMain(), 500);
  }
});

console.log('✅ ChartManager cargado correctamente');
console.log('📊 API disponible en: window.chartsAPI');
console.log('🎯 Auto-inicialización activa para detección de página');