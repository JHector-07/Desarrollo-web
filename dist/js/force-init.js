/**
 * Script de inicialización forzada para garantizar datos en las gráficas
 * Ejecutar si las gráficas aparecen vacías
 */

(function() {
  'use strict';
  
  console.log('🔧 Ejecutando inicialización forzada...');
  
  // Función para forzar inicialización de datos
  function forceInitializeData() {
    if (!window.dataManager) {
      console.error('❌ DataManager no disponible');
      return false;
    }
    
    console.log('📊 Verificando datos existentes...');
    const existingNotas = window.dataManager.getNotas();
    
    if (existingNotas.length === 0) {
      console.log('📝 No hay datos, creando datos de ejemplo...');
      
      // Datos de ejemplo más completos
      const notasEjemplo = [
        { estudiante: 'Juan Pérez', materia: 'Matemáticas', periodo: 1, nota: 4.2, observaciones: 'Buen rendimiento' },
        { estudiante: 'Juan Pérez', materia: 'Matemáticas', periodo: 2, nota: 4.5, observaciones: 'Mejorando' },
        { estudiante: 'Juan Pérez', materia: 'Matemáticas', periodo: 3, nota: 4.1, observaciones: 'Consistente' },
        { estudiante: 'Juan Pérez', materia: 'Matemáticas', periodo: 4, nota: 4.3, observaciones: 'Buen cierre' },
        
        { estudiante: 'María García', materia: 'Física', periodo: 1, nota: 3.8, observaciones: '' },
        { estudiante: 'María García', materia: 'Física', periodo: 2, nota: 4.0, observaciones: 'Progreso' },
        { estudiante: 'María García', materia: 'Física', periodo: 3, nota: 4.2, observaciones: 'Muy bien' },
        { estudiante: 'María García', materia: 'Física', periodo: 4, nota: 4.4, observaciones: 'Excelente' },
        
        { estudiante: 'Carlos López', materia: 'Química', periodo: 1, nota: 4.5, observaciones: 'Excelente' },
        { estudiante: 'Carlos López', materia: 'Química', periodo: 2, nota: 4.3, observaciones: 'Muy bueno' },
        { estudiante: 'Carlos López', materia: 'Química', periodo: 3, nota: 4.6, observaciones: 'Sobresaliente' },
        { estudiante: 'Carlos López', materia: 'Química', periodo: 4, nota: 4.7, observaciones: 'Extraordinario' },
        
        { estudiante: 'Ana Torres', materia: 'Historia', periodo: 1, nota: 3.2, observaciones: 'Requiere refuerzo' },
        { estudiante: 'Ana Torres', materia: 'Historia', periodo: 2, nota: 3.5, observaciones: 'Mejorando' },
        { estudiante: 'Ana Torres', materia: 'Historia', periodo: 3, nota: 3.8, observaciones: 'Buen progreso' },
        { estudiante: 'Ana Torres', materia: 'Historia', periodo: 4, nota: 4.0, observaciones: 'Logró la meta' },
        
        { estudiante: 'Luis Martín', materia: 'Inglés', periodo: 1, nota: 4.0, observaciones: 'Buen progreso' },
        { estudiante: 'Luis Martín', materia: 'Inglés', periodo: 2, nota: 3.9, observaciones: 'Estable' },
        { estudiante: 'Luis Martín', materia: 'Inglés', periodo: 3, nota: 4.1, observaciones: 'Mejorando' },
        { estudiante: 'Luis Martín', materia: 'Inglés', periodo: 4, nota: 4.2, observaciones: 'Buen nivel' },
        
        // Más estudiantes y notas para tener mejores estadísticas
        { estudiante: 'Sofia Ruiz', materia: 'Matemáticas', periodo: 1, nota: 3.5, observaciones: 'Regular' },
        { estudiante: 'Sofia Ruiz', materia: 'Matemáticas', periodo: 2, nota: 3.7, observaciones: 'Mejorando' },
        { estudiante: 'Sofia Ruiz', materia: 'Matemáticas', periodo: 3, nota: 3.9, observaciones: 'Progreso' },
        { estudiante: 'Sofia Ruiz', materia: 'Matemáticas', periodo: 4, nota: 4.1, observaciones: 'Buen final' },
        
        { estudiante: 'Diego Morales', materia: 'Física', periodo: 1, nota: 2.8, observaciones: 'Dificultades' },
        { estudiante: 'Diego Morales', materia: 'Física', periodo: 2, nota: 3.1, observaciones: 'Leve mejora' },
        { estudiante: 'Diego Morales', materia: 'Física', periodo: 3, nota: 3.4, observaciones: 'Avanzando' },
        { estudiante: 'Diego Morales', materia: 'Física', periodo: 4, nota: 3.7, observaciones: 'Recuperándose' }
      ];
      
      // Crear todas las notas
      notasEjemplo.forEach(nota => {
        window.notasAPI.create(nota);
      });
      
      console.log(`✅ Creadas ${notasEjemplo.length} notas de ejemplo`);
      return true;
    } else {
      console.log(`📊 Ya existen ${existingNotas.length} notas`);
      return true;
    }
  }
  
  // Función para forzar actualización de gráficas
  function forceUpdateCharts() {
    console.log('🔄 Forzando actualización de gráficas...');
    
    if (window.chartsAPI) {
      // Intentar reinicializar basado en la página actual
      const currentPage = window.location.pathname.toLowerCase();
      
      if (currentPage.includes('dashboard.html')) {
        console.log('📊 Reinicializando gráficas de dashboard...');
        window.chartsAPI.initDashboard();
      } else if (currentPage.includes('index.html') || currentPage === '/' || currentPage === '') {
        console.log('📈 Reinicializando gráficas principales...');
        window.chartsAPI.initMain();
      }
      
      // Forzar actualización general
      setTimeout(() => {
        window.chartsAPI.update();
      }, 1000);
      
    } else {
      console.error('❌ ChartsAPI no disponible');
    }
  }
  
  // Función principal de inicialización
  function runForceInit() {
    console.log('🚀 Iniciando forzado de datos y gráficas...');
    
    // Verificar disponibilidad de APIs
    if (!window.dataManager || !window.chartManager) {
      console.log('⏳ Esperando que se carguen los scripts...');
      setTimeout(runForceInit, 500);
      return;
    }
    
    // Forzar datos
    const dataInitialized = forceInitializeData();
    
    if (dataInitialized) {
      // Esperar un poco y luego forzar gráficas
      setTimeout(() => {
        forceUpdateCharts();
      }, 500);
    }
  }
  
  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runForceInit);
  } else {
    runForceInit();
  }
  
  // Exponer función global para uso manual
  window.forceInitCharts = function() {
    console.log('🔧 Inicialización forzada manual...');
    runForceInit();
  };
  
  // Función específica para debug del dashboard principal
  window.debugMainDashboard = function() {
    console.log('🔍 Debug específico del dashboard principal...');
    
    // Verificar elemento de gráfica
    const chartElement = document.querySelector('#graficaPromedio');
    console.log('📊 Elemento #graficaPromedio:', chartElement);
    
    if (!chartElement) {
      console.error('❌ Elemento #graficaPromedio NO encontrado');
      return;
    }
    
    // Verificar datos
    if (window.dataManager) {
      const notas = window.dataManager.getNotas();
      const stats = window.dataManager.getEstadisticas();
      console.log('📈 Datos disponibles:', {
        totalNotas: notas.length,
        estadisticas: stats
      });
      
      if (notas.length === 0) {
        console.log('📝 Inicializando datos...');
        forceInitializeData();
      }
      
      // Forzar recreación de gráfica
      if (window.chartManager && window.chartsAPI) {
        console.log('🔄 Forzando recreación de gráfica principal...');
        
        // Limpiar gráfica existente si existe
        if (window.chartManager.charts && window.chartManager.charts.has('sales-chart')) {
          window.chartManager.charts.get('sales-chart').destroy();
          window.chartManager.charts.delete('sales-chart');
        }
        
        // Recrear gráfica
        setTimeout(() => {
          window.chartsAPI.initMain();
        }, 500);
      }
    } else {
      console.error('❌ DataManager no disponible');
    }
  };
  
  console.log('✅ Script de inicialización forzada cargado');
  console.log('💡 Tip: Ejecuta window.forceInitCharts() en la consola si las gráficas no aparecen');
  console.log('🔧 Tip: Ejecuta window.debugMainDashboard() para debug específico del dashboard principal');
  
})();