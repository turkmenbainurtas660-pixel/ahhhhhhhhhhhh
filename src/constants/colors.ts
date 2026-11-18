// Жаңа палитра: кобальт сия + алма қызылы + сары баттер
export const colors = {
  bg: '#F1F3FA',
  surface: '#FFFFFF',
  ink: '#16205B',
  muted: '#6B7299',
  line: '#D5D9EC',
  accent: '#E8334A',
  onAccent: '#FFFFFF',
  butter: '#FFE27A',
  sky: '#DCE3FF',

  // ескі кілттер (ProductCard/Navigator-да қолданылса, сынбас үшін)
  primary: '#E8334A',
  dark: '#16205B',
  grey: '#6B7299',
  white: '#FFFFFF',
};

export const font = { reg: 'Montserrat_400Regular', bold: 'Montserrat_600SemiBold' };

// Қатты (blur-сыз) көлеңке — бүкіл қолданбаның қолтаңбасы
export const hard = {
  shadowColor: '#16205B',
  shadowOffset: { width: 3, height: 3 },
  shadowOpacity: 1,
  shadowRadius: 0,
  elevation: 0,
} as const;
