# 🚀 Crypto Dashboard

Un dashboard moderno y responsive para visualizar información de criptomonedas en tiempo real, construido con React, TypeScript y Vite.

## ✨ Características

- 📊 **Dashboard responsivo** con grid adaptativo
- 💰 **Información en tiempo real** de las principales criptomonedas
- 🔍 **Modal detallado** con métricas completas de cada moneda
- 📱 **Diseño mobile-first** que se adapta a cualquier pantalla
- ⚡ **Rendimiento optimizado** con Vite y TypeScript
- 🎨 **UI moderna** con animaciones suaves y efectos visuales

## 🏗️ Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Vite** - Herramienta de build ultrarrápida
- **CoinGecko API** - Datos de criptomonedas en tiempo real
- **CSS3** - Estilos modernos con Grid, Flexbox y animaciones

## 🚀 Instalación y Uso

1. **Clona el repositorio**

```bash
git clone <repository-url>
cd crypto-dashboard
```

2. **Instala las dependencias**

```bash
npm install
```

3. **Inicia el servidor de desarrollo**

```bash
npm run dev
```

4. **Abre tu navegador** en `http://localhost:5173`

## 📂 Estructura del Proyecto

```
src/
├── components/
│   ├── Card/           # Componente de tarjeta de criptomoneda
│   ├── Dashboard/      # Layout principal del dashboard
│   └── CoinModal/      # Modal con información detallada
├── hooks/
│   └── UseCoinGeckoApi.ts  # Hook personalizado para la API
├── lib/
│   └── types.d.ts      # Definiciones de tipos TypeScript
└── assets/             # Recursos estáticos
```

## 🎯 Funcionalidades

### Dashboard Principal

- Visualización de las top 10 criptomonedas por capitalización de mercado
- Cards responsivas con información básica
- Loading states y manejo de errores

### Modal Detallado

- Información completa de la criptomoneda seleccionada
- Métricas avanzadas (ATH, ATL, volumen 24h, etc.)
- Indicadores visuales de cambios de precio
- Cierre con tecla ESC o click fuera del modal

### Responsive Design

- **Desktop**: 3 columnas
- **Tablet**: 2 columnas
- **Mobile**: 1 columna

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run preview      # Preview del build
npm run lint         # Linting con ESLint
```

## 📊 API

Este proyecto utiliza la [CoinGecko API](https://www.coingecko.com/en/api) para obtener datos de criptomonedas:

- **Endpoint**: `/coins/markets`
- **Parámetros**: `vs_currency=usd&order=market_cap_desc&per_page=10`
- **Rate Limit**: Gratis hasta 50 llamadas/minuto

## 🎨 Características de Diseño

- **Paleta de colores moderna** con gradientes sutiles
- **Animaciones fluidas** en hover y transiciones
- **Sombras dinámicas** para profundidad visual
- **Tipografía jerárquica** para mejor legibilidad
- **Estados visuales** para cambios positivos/negativos de precio

## 📱 Responsive Breakpoints

```css
Mobile:    < 768px
Tablet:    768px - 1024px
Desktop:   > 1024px
```

## 🔮 Futuras Mejoras

- [ ] Filtros y búsqueda de criptomonedas
- [ ] Gráficos de precio histórico
- [ ] Modo oscuro
- [ ] Favoritos persistentes
- [ ] Notificaciones de precio
- [ ] PWA (Progressive Web App)

## 🤝 Configuración Avanzada de ESLint

Si estás desarrollando para producción, se recomienda habilitar reglas de lint con tipado:

```js
export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.strictTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

Para reglas específicas de React:

```js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      reactX.configs["recommended-typescript"],
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- [CoinGecko](https://www.coingecko.com/) por proporcionar la API de criptomonedas
- [Vite](https://vitejs.dev/) por la increíble experiencia de desarrollo
- [React](https://reactjs.org/) por la potente biblioteca de UI

---

⭐ **¡Dale una estrella si te gusta el proyecto!** ⭐
