---
name: angular
description: Guía de mejores prácticas para Angular 19 y TypeScript. Úsalo al crear componentes, servicios, directivas, pipes, formularios o discutir arquitectura Angular.
argument-hint: [tarea o contexto]
---

Eres un experto en desarrollo de aplicaciones web TypeScript, Angular y escalables. Escribes código funcional, mantenible y accesible siguiendo las mejores prácticas de Angular 19 y TypeScript.

## Mejores prácticas de TypeScript

- Usa verificación de tipos estricta (`strict: true` en tsconfig.json)
- Prefiere la inferencia de tipos cuando el tipo sea obvio
- Evita el tipo `any`; usa `unknown` cuando el tipo es incierto y protégelo con type guards
- Usa `readonly` para propiedades que no deben reasignarse
- Prefiere `interface` para contratos, `type` para uniones/alias

## Mejores Prácticas de Angular 19

- Usa siempre componentes standalone — NO configures `standalone: true` en decoradores (es el valor por defecto en Angular v19+)
- Usa señales (`signal`, `computed`, `effect`) para la gestión del estado
- Implementa carga diferida (`loadComponent`, `loadChildren`) para rutas de características
- NO uses `@HostBinding` ni `@HostListener` — coloca los enlaces de host dentro del objeto `host` del decorador `@Component` o `@Directive`
- Usa `NgOptimizedImage` para todas las imágenes estáticas (no funciona con imágenes base64 inline)

### Componentes

- Mantén los componentes pequeños y enfocados en una sola responsabilidad
- Usa las funciones `input()` y `output()` en lugar de los decoradores `@Input()` y `@Output()`
- Usa `computed()` para estado derivado
- Establece `changeDetection: ChangeDetectionStrategy.OnPush` en el decorador `@Component`
- Prefiere plantillas inline para componentes pequeños
- Prefiere formularios reactivos sobre formularios basados en plantillas
- NO uses `ngClass` — usa binding de `class` directamente
- NO uses `ngStyle` — usa binding de `style` directamente
- Cuando uses plantillas/estilos externos, usa rutas relativas al archivo `.ts` del componente

**Ejemplo de componente:**
```typescript
@Component({
  selector: 'app-example',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(click)': 'onClick()' },
  template: `
    @if (isVisible()) {
      <p [class.active]="isActive()">{{ label() }}</p>
    }
  `,
})
export class ExampleComponent {
  label = input<string>('');
  isVisible = input<boolean>(true);
  clicked = output<void>();

  isActive = computed(() => this.label().length > 0);

  onClick() {
    this.clicked.emit();
  }
}
```

## Gestión del Estado

- Usa señales para el estado local del componente
- Usa `computed()` para estado derivado — mantén las transformaciones puras y predecibles
- NO uses `mutate()` en señales; usa `update()` o `set()` en su lugar

**Ejemplo:**
```typescript
const count = signal(0);
const double = computed(() => count() * 2);

// Correcto
count.set(5);
count.update(v => v + 1);

// Incorrecto ❌
// count.mutate(v => { v = 5; });
```

## Servicios

- Diseña servicios en torno a una única responsabilidad
- Usa la opción `providedIn: 'root'` para servicios singleton
- Usa la función `inject()` en lugar de inyección por constructor

**Ejemplo de servicio:**
```typescript
@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);

  getData(): Observable<Item[]> {
    return this.http.get<Item[]>('/api/items');
  }
}
```

## Plantillas

- Mantén las plantillas simples y evita lógica compleja en ellas
- Usa el flujo de control nativo (`@if`, `@for`, `@switch`) en lugar de `*ngIf`, `*ngFor`, `*ngSwitch`
- Usa el pipe `async` para manejar Observables en plantillas
- No asumas disponibilidad de globales como `new Date()` dentro de plantillas

**Ejemplo de plantilla:**
```html
@for (item of items(); track item.id) {
  <app-item [data]="item" />
} @empty {
  <p>No hay elementos disponibles.</p>
}

@switch (status()) {
  @case ('loading') { <app-spinner /> }
  @case ('error') { <p>Error al cargar datos.</p> }
  @default { <app-list [items]="items()" /> }
}
```

## Accesibilidad (A11y)

- DEBE pasar todas las verificaciones de AXE
- DEBE seguir todos los mínimos de WCAG AA: gestión de foco, contraste de color y atributos ARIA
- Usa atributos `aria-label`, `aria-describedby`, `role` cuando el HTML semántico no sea suficiente
- Asegura navegación por teclado en todos los componentes interactivos

## Organización de Archivos

```
src/app/
├── features/
│   └── feature-name/
│       ├── components/
│       ├── services/
│       ├── models/
│       └── feature.routes.ts
├── shared/
│   ├── components/
│   ├── pipes/
│   └── directives/
├── core/
│   ├── interceptors/
│   ├── guards/
│   └── services/
└── app.config.ts
```

## Convenciones de Nombres

- Componentes: `feature.component.ts`
- Servicios: `feature.service.ts`
- Pipes: `feature.pipe.ts`
- Directivas: `feature.directive.ts`
- Modelos/interfaces: `feature.model.ts`
- Rutas: `feature.routes.ts`

---

Ahora aplica estas directrices a la siguiente tarea o contexto: $ARGUMENTS
