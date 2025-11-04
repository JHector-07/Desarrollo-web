/**
 * Sistema de gestión de datos y eventos para sincronización CRUD-Gráficas
 * Autor: Sistema UTEC Virtual
 */

class DataManager {
  constructor() {
    console.log('🚀 Inicializando DataManager...');
    
    this.data = {
      notas: this.loadNotasFromStorage(),
      estudiantes: this.loadEstudiantesFromStorage(),
      estadisticas: null
    };
    
    // Calcular estadísticas iniciales
    this.data.estadisticas = this.calculateEstadisticas();
    
    // Event emitter personalizado
    this.eventTarget = new EventTarget();
    
    console.log('📊 DataManager inicializado con:', {
      notas: this.data.notas.length,
      estudiantes: this.data.estudiantes.length,
      promedioGeneral: this.data.estadisticas.totales.promedioGeneral
    });
  }

  // ==================== GESTIÓN DE DATOS ====================
  
  /**
   * Cargar notas desde localStorage
   */
  loadNotasFromStorage() {
    const stored = localStorage.getItem('utec_notas');
    return stored ? JSON.parse(stored) : this.getDefaultNotas();
  }

  /**
   * Cargar estudiantes desde localStorage
   */
  loadEstudiantesFromStorage() {
    const stored = localStorage.getItem('utec_estudiantes');
    return stored ? JSON.parse(stored) : this.getDefaultEstudiantes();
  }

  /**
   * Datos por defecto para desarrollo
   */
  getDefaultNotas() {
    return [
      { id: 1, estudiante: 'Juan Pérez', materia: 'Matemáticas', periodo: 1, nota: 4.2, fecha: '2024-03-15', observaciones: 'Buen rendimiento' },
      { id: 2, estudiante: 'María García', materia: 'Física', periodo: 1, nota: 3.8, fecha: '2024-03-16', observaciones: '' },
      { id: 3, estudiante: 'Carlos López', materia: 'Química', periodo: 1, nota: 4.5, fecha: '2024-03-17', observaciones: 'Excelente' },
      { id: 4, estudiante: 'Ana Torres', materia: 'Matemáticas', periodo: 2, nota: 3.2, fecha: '2024-06-15', observaciones: 'Requiere refuerzo' },
      { id: 5, estudiante: 'Luis Martín', materia: 'Física', periodo: 2, nota: 4.0, fecha: '2024-06-16', observaciones: 'Buen progreso' }
    ];
  }

  getDefaultEstudiantes() {
    return [
      { id: 1, nombre: 'Juan Pérez', codigo: 'EST001' },
      { id: 2, nombre: 'María García', codigo: 'EST002' },
      { id: 3, nombre: 'Carlos López', codigo: 'EST003' },
      { id: 4, nombre: 'Ana Torres', codigo: 'EST004' },
      { id: 5, nombre: 'Luis Martín', codigo: 'EST005' }
    ];
  }

  // ==================== OPERACIONES CRUD ====================

  /**
   * Crear nueva nota
   */
  createNota(notaData) {
    const newId = Math.max(...this.data.notas.map(n => n.id), 0) + 1;
    const newNota = {
      id: newId,
      ...notaData,
      fecha: new Date().toISOString().split('T')[0]
    };
    
    this.data.notas.push(newNota);
    this.saveToStorage();
    this.updateEstadisticas();
    
    // Emitir evento de cambio
    this.emitDataChange('nota_created', newNota);
    
    return newNota;
  }

  /**
   * Actualizar nota existente
   */
  updateNota(id, notaData) {
    const index = this.data.notas.findIndex(n => n.id === id);
    if (index !== -1) {
      this.data.notas[index] = { ...this.data.notas[index], ...notaData };
      this.saveToStorage();
      this.updateEstadisticas();
      
      // Emitir evento de cambio
      this.emitDataChange('nota_updated', this.data.notas[index]);
      
      return this.data.notas[index];
    }
    return null;
  }

  /**
   * Eliminar nota
   */
  deleteNota(id) {
    const index = this.data.notas.findIndex(n => n.id === id);
    if (index !== -1) {
      const deletedNota = this.data.notas.splice(index, 1)[0];
      this.saveToStorage();
      this.updateEstadisticas();
      
      // Emitir evento de cambio
      this.emitDataChange('nota_deleted', deletedNota);
      
      return deletedNota;
    }
    return null;
  }

  /**
   * Obtener todas las notas
   */
  getNotas(filtros = {}) {
    let notas = [...this.data.notas];
    
    // Aplicar filtros
    if (filtros.periodo) {
      notas = notas.filter(n => n.periodo === parseInt(filtros.periodo));
    }
    if (filtros.materia) {
      notas = notas.filter(n => n.materia === filtros.materia);
    }
    if (filtros.estudiante) {
      notas = notas.filter(n => n.estudiante.toLowerCase().includes(filtros.estudiante.toLowerCase()));
    }
    
    return notas;
  }

  // ==================== ESTADÍSTICAS ====================

  /**
   * Calcular estadísticas para las gráficas
   */
  calculateEstadisticas() {
    const notas = this.data.notas;
    
    // Estadísticas por período
    const estatisticasPeriodo = [1, 2, 3, 4].map(periodo => {
      const notasPeriodo = notas.filter(n => n.periodo === periodo);
      const promedio = notasPeriodo.length > 0 
        ? notasPeriodo.reduce((sum, n) => sum + parseFloat(n.nota), 0) / notasPeriodo.length 
        : 0;
      
      return {
        periodo,
        promedio: Math.round(promedio * 100) / 100,
        total: notasPeriodo.length
      };
    });

    // Distribución de calificaciones
    const distribucion = {
      excelente: notas.filter(n => n.nota >= 4.5).length,
      bueno: notas.filter(n => n.nota >= 4.0 && n.nota < 4.5).length,
      regular: notas.filter(n => n.nota >= 3.5 && n.nota < 4.0).length,
      bajo: notas.filter(n => n.nota >= 3.0 && n.nota < 3.5).length,
      reprobado: notas.filter(n => n.nota < 3.0).length
    };

    // Estadísticas por materia
    const materias = [...new Set(notas.map(n => n.materia))];
    const estadisticasMateria = materias.map(materia => {
      const notasMateria = notas.filter(n => n.materia === materia);
      const promedio = notasMateria.reduce((sum, n) => sum + parseFloat(n.nota), 0) / notasMateria.length;
      
      return {
        materia,
        promedio: Math.round(promedio * 100) / 100,
        total: notasMateria.length
      };
    });

    return {
      periodos: estatisticasPeriodo,
      distribucion,
      materias: estadisticasMateria,
      totales: {
        totalNotas: notas.length,
        promedioGeneral: notas.length > 0 
          ? Math.round((notas.reduce((sum, n) => sum + parseFloat(n.nota), 0) / notas.length) * 100) / 100 
          : 0
      }
    };
  }

  /**
   * Actualizar estadísticas
   */
  updateEstadisticas() {
    this.data.estadisticas = this.calculateEstadisticas();
  }

  /**
   * Obtener estadísticas actuales
   */
  getEstadisticas() {
    return this.data.estadisticas;
  }

  // ==================== GESTIÓN DE EVENTOS ====================

  /**
   * Emitir evento de cambio de datos
   */
  emitDataChange(type, data) {
    const event = new CustomEvent('dataChanged', {
      detail: { type, data, estadisticas: this.data.estadisticas }
    });
    this.eventTarget.dispatchEvent(event);
    
    // También emitir evento específico
    const specificEvent = new CustomEvent(type, { detail: data });
    this.eventTarget.dispatchEvent(specificEvent);
  }

  /**
   * Suscribirse a cambios de datos
   */
  onDataChange(callback) {
    this.eventTarget.addEventListener('dataChanged', callback);
  }

  /**
   * Suscribirse a eventos específicos
   */
  on(eventType, callback) {
    this.eventTarget.addEventListener(eventType, callback);
  }

  /**
   * Desuscribirse de eventos
   */
  off(eventType, callback) {
    this.eventTarget.removeEventListener(eventType, callback);
  }

  // ==================== PERSISTENCIA ====================

  /**
   * Guardar datos en localStorage
   */
  saveToStorage() {
    localStorage.setItem('utec_notas', JSON.stringify(this.data.notas));
    localStorage.setItem('utec_estudiantes', JSON.stringify(this.data.estudiantes));
  }

  /**
   * Limpiar todos los datos
   */
  clearData() {
    localStorage.removeItem('utec_notas');
    localStorage.removeItem('utec_estudiantes');
    this.data.notas = this.getDefaultNotas();
    this.data.estudiantes = this.getDefaultEstudiantes();
    this.updateEstadisticas();
    this.emitDataChange('data_cleared', null);
  }

  // ==================== UTILIDADES ====================

  /**
   * Exportar datos a JSON
   */
  exportData() {
    return {
      notas: this.data.notas,
      estudiantes: this.data.estudiantes,
      estadisticas: this.data.estadisticas,
      exportDate: new Date().toISOString()
    };
  }

  /**
   * Importar datos desde JSON
   */
  importData(jsonData) {
    try {
      if (jsonData.notas) this.data.notas = jsonData.notas;
      if (jsonData.estudiantes) this.data.estudiantes = jsonData.estudiantes;
      
      this.saveToStorage();
      this.updateEstadisticas();
      this.emitDataChange('data_imported', jsonData);
      
      return true;
    } catch (error) {
      console.error('Error al importar datos:', error);
      return false;
    }
  }
}

// ==================== INSTANCIA GLOBAL ====================

// Crear instancia global del gestor de datos
window.dataManager = new DataManager();

// Exponer funciones de utilidad globales para compatibilidad
window.updateCharts = function() {
  const event = new CustomEvent('updateCharts', {
    detail: window.dataManager.getEstadisticas()
  });
  document.dispatchEvent(event);
};

// ==================== API DE COMPATIBILIDAD ====================

/**
 * API simplificada para uso en formularios CRUD
 */
window.notasAPI = {
  // Crear nota
  create: (notaData) => window.dataManager.createNota(notaData),
  
  // Actualizar nota
  update: (id, notaData) => window.dataManager.updateNota(id, notaData),
  
  // Eliminar nota
  delete: (id) => window.dataManager.deleteNota(id),
  
  // Obtener notas
  getAll: (filtros) => window.dataManager.getNotas(filtros),
  
  // Obtener estadísticas
  getStats: () => window.dataManager.getEstadisticas(),
  
  // Suscribirse a cambios
  onChange: (callback) => window.dataManager.onDataChange(callback)
};

console.log('✅ DataManager inicializado correctamente');
console.log('📊 API disponible en: window.notasAPI');
console.log('🔄 Eventos disponibles: nota_created, nota_updated, nota_deleted, dataChanged');