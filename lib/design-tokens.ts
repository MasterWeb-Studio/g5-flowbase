// Bu dosya scaffolder tarafından üretilir — elle düzenleme.
export const designTokens = {
  "colors": {
    "primary": "#6366F1",
    "secondary": "#0F172A",
    "accent": "#F59E0B",
    "background": "#FAFAFA",
    "foreground": "#0F172A",
    "muted": "#64748B",
    "border": "#E2E8F0"
  },
  "typography": {
    "headingFont": "Fraunces",
    "bodyFont": "Inter",
    "headingWeight": 600,
    "bodyWeight": 400,
    "scale": "spacious"
  },
  "layout": {
    "style": "editorial",
    "radius": "lg",
    "density": "airy",
    "containerWidth": "normal"
  },
  "mood": [
    "refined",
    "approachable",
    "innovative",
    "calm",
    "trustworthy"
  ]
} as const;

export type DesignTokensShape = typeof designTokens;
