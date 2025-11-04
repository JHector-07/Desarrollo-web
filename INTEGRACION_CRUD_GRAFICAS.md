# 📊 Sistema de Interconexión CRUD-Gráficas
## UTEC Virtual - Integración Automática de Datos

### 🎯 **¿Qué hace este sistema?**

Este sistema permite que las **gráficas se actualicen automáticamente** cada vez que realizas operaciones CRUD (Crear, Leer, Actualizar, Eliminar) en las notas estudiantiles. No necesitas refrescar la página ni hacer nada manual.

---

## 🔧 **Archivos Creados**

### 1. **`/dist/js/data-manager.js`**
- ✅ Gestiona todos los datos (notas, estudiantes, estadísticas)
- ✅ Operaciones CRUD completas
- ✅ Sistema de eventos para notificar cambios
- ✅ Persistencia en localStorage
- ✅ Cálculo automático de estadísticas

### 2. **`/dist/js/chart-manager.js`**
- ✅ Gestor de gráficas (Chart.js y ApexCharts)
- ✅ Actualización automática cuando cambian los datos
- ✅ Auto-detección de página para inicializar gráficas correctas
- ✅ Configuraciones dinámicas basadas en datos reales

---

## 🚀 **Cómo Funciona**

### **Flujo de Actualización Automática:**

```
1. Usuario hace operación CRUD (crear/editar/eliminar nota)
   ↓
2. DataManager actualiza los datos y calcula estadísticas
   ↓
3. DataManager emite evento de cambio
   ↓
4. ChartManager escucha el evento y actualiza gráficas
   ↓
5. Las gráficas se actualizan automáticamente con animaciones
```

---

## 📋 **Páginas Integradas**

### 🎓 **Dashboard Principal (`/dist/index.html`)**
- **Gráfica principal**: Ahora usa datos académicos reales
- **Cards estadísticas**: Totales de estudiantes, notas, promedio general
- **Auto-actualización**: Cuando cambien los datos desde CRUD

### 📝 **CRUD de Notas (`/dist/notas/ingreso.html`)**
- **Operaciones completas**: Crear, editar, eliminar notas
- **Validación en tiempo real**: Estado de notas según calificación
- **Notificaciones**: Toast notifications para feedback
- **Filtros avanzados**: Por estudiante, materia, período
- **Persistencia**: Datos guardados automáticamente

### 📊 **Dashboard de Notas (`/dist/notas/dashboard.html`)**
- **Gráfica por período**: Evolución del rendimiento académico
- **Distribución de notas**: Visualización por rangos de calificación
- **Estadísticas en tiempo real**: Cards que se actualizan automáticamente
- **Animaciones**: Transiciones suaves al actualizar datos

---

## 🎮 **APIs Disponibles**

### **DataManager API (`window.notasAPI`)**
```javascript
// Crear nota
window.notasAPI.create({
  estudiante: 'Juan Pérez',
  materia: 'Matemáticas',
  periodo: 1,
  nota: 4.2,
  observaciones: 'Buen rendimiento'
});

// Actualizar nota
window.notasAPI.update(id, { nota: 4.5 });

// Eliminar nota
window.notasAPI.delete(id);

// Obtener notas (con filtros)
window.notasAPI.getAll({ periodo: 1, materia: 'Matemáticas' });

// Obtener estadísticas
window.notasAPI.getStats();

// Escuchar cambios
window.notasAPI.onChange((event) => {
  console.log('Datos actualizados:', event.detail);
});
```

### **ChartManager API (`window.chartsAPI`)**
```javascript
// Inicializar gráficas de dashboard
window.chartsAPI.initDashboard();

// Inicializar gráficas principales
window.chartsAPI.initMain();

// Actualizar manualmente
window.chartsAPI.update();

// Obtener información
window.chartsAPI.info();

// Reinicializar todo
window.chartsAPI.reinit();
```

---

## 🔄 **Tipos de Eventos**

El sistema emite eventos personalizados que puedes escuchar:

- **`nota_created`**: Cuando se crea una nueva nota
- **`nota_updated`**: Cuando se actualiza una nota existente
- **`nota_deleted`**: Cuando se elimina una nota
- **`dataChanged`**: Evento general para cualquier cambio
- **`chartsUpdated`**: Cuando las gráficas se actualizan

---

## 💾 **Persistencia de Datos**

### **LocalStorage**
Los datos se guardan automáticamente en el navegador:
- `utec_notas`: Array de todas las notas
- `utec_estudiantes`: Array de estudiantes

### **Exportar/Importar**
```javascript
// Exportar datos
const data = window.dataManager.exportData();

// Importar datos
window.dataManager.importData(jsonData);
```

---

## 🎨 **Características Visuales**

### **Gráficas Dinámicas**
- ✅ **Chart.js**: Para dashboard de notas (líneas, donut)
- ✅ **ApexCharts**: Para dashboard principal (área, sparklines)
- ✅ **Animaciones**: Transiciones suaves al actualizar
- ✅ **Responsive**: Se adaptan a diferentes tamaños de pantalla

### **Notificaciones**
- ✅ **Toast Notifications**: Feedback visual para operaciones
- ✅ **Estados de notas**: Badges con colores según calificación
- ✅ **Validación en tiempo real**: Indicadores visuales de estado

### **Estadísticas en Tiempo Real**
- ✅ **Contadores animados**: Números que se actualizan con animación
- ✅ **Cards dinámicas**: Información que cambia automáticamente
- ✅ **Distribución de notas**: Visualización por rangos

---

## 🔍 **Datos de Ejemplo**

El sistema viene con datos de prueba incluidos:

```javascript
{
  estudiantes: ['Juan Pérez', 'María García', 'Carlos López', 'Ana Torres', 'Luis Martín'],
  materias: ['Matemáticas', 'Física', 'Química'],
  períodos: [1, 2, 3, 4],
  notas: [
    { estudiante: 'Juan Pérez', materia: 'Matemáticas', periodo: 1, nota: 4.2 },
    { estudiante: 'María García', materia: 'Física', periodo: 1, nota: 3.8 },
    // ... más datos
  ]
}
```

---

## 🚀 **Cómo Probar**

### **1. Abrir CRUD de Notas**
```
http://localhost/dist/notas/ingreso.html
```

### **2. Crear/Editar/Eliminar Notas**
- Usa el botón "Nueva Nota"
- Llena el formulario
- Guarda los cambios

### **3. Ver Dashboard de Notas**
```
http://localhost/dist/notas/dashboard.html
```
- Las gráficas deben mostrar los datos actualizados
- Los contadores deben reflejar los cambios

### **4. Ver Dashboard Principal**
```
http://localhost/dist/index.html
```
- La gráfica principal debe usar datos académicos reales
- Las estadísticas deben estar actualizadas

---

## ⚡ **Ventajas del Sistema**

### **Para Usuarios**
- ✅ **Automático**: No hay que refrescar nada manualmente
- ✅ **Intuitivo**: Feedback visual inmediato
- ✅ **Rápido**: Datos sincronizados en tiempo real
- ✅ **Confiable**: Validaciones y manejo de errores

### **Para Desarrolladores**
- ✅ **Modular**: Código organizado en módulos independientes
- ✅ **Extensible**: Fácil agregar nuevas gráficas o funcionalidades
- ✅ **Mantenible**: API clara y documentada
- ✅ **Reutilizable**: Se puede usar en otros proyectos

---

## 🔧 **Personalización**

### **Agregar Nueva Gráfica**
```javascript
// En chart-manager.js
function createMyChart(estadisticas) {
  const config = {
    // ... configuración de la gráfica
  };
  
  this.createChartJS('miCanvas', config, 'mi-grafica');
}

// Registrar para actualizaciones automáticas
window.chartManager.registerChart('mi-grafica', createMyChart);
```

### **Agregar Nuevo Tipo de Datos**
```javascript
// En data-manager.js
createMateria(materiaData) {
  // ... lógica para crear materia
  this.emitDataChange('materia_created', newMateria);
}
```

---

## 🐛 **Solución de Problemas**

### **Las gráficas no se actualizan**
1. Verificar que los scripts estén cargados:
   ```javascript
   console.log(window.dataManager);
   console.log(window.chartManager);
   ```

2. Verificar eventos en la consola:
   ```javascript
   window.dataManager.onDataChange((e) => console.log(e));
   ```

### **Datos no se guardan**
1. Verificar localStorage:
   ```javascript
   console.log(localStorage.getItem('utec_notas'));
   ```

2. Verificar permisos del navegador para localStorage

### **Errores en gráficas**
1. Verificar que Chart.js y ApexCharts estén cargados
2. Verificar que los elementos HTML existan
3. Verificar la consola para errores específicos

---

## 📚 **Recursos Adicionales**

- **Chart.js**: https://www.chartjs.org/docs/
- **ApexCharts**: https://apexcharts.com/docs/
- **Bootstrap 5**: https://getbootstrap.com/docs/5.3/
- **AdminLTE**: https://adminlte.io/docs/

---

**🎉 ¡El sistema está listo para usar! Ahora las gráficas se actualizarán automáticamente cada vez que hagas cambios en el CRUD.**