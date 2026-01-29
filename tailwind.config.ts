{
  "content": "import type { Config } from 'tailwindcss';\n\nconst config: Config = {\n  content: [\n    './app/**/*.{js,ts,jsx,tsx}',\n    './components/**/*.{js,ts,jsx,tsx}'\n  ],\n  theme: {\n    extend: {\n      colors: {\n        coffee: '#6F4E37',\n        cream: '#FFF5E1',\n        accent: '#D2691E'\n      }\n    }\n  },\n  plugins: []\n};\n\nexport default config;\n"
}