export interface FormData {
  imageGroup: string;
  imageSubtype: string;
  content: string;
  targetGroup: string;
  age: string;
  language: string;
  font: string;
  customFont: string;
  // Visual Settings
  visualStyle: string;
  size: string;
  colors: string;
  lighting: string;
  resolution: string;
  extras: string;
}

export interface AppConfig {
  projectName: string;
  theme: string;
  primaryColor: string;
  signature: string;
}

export enum StepType {
  DROPDOWN = 'dropdown',
  TEXT_AREA = 'text_area',
  TEXT_INPUT = 'text_input',
  MULTI_FIELD = 'multi_field',
  OUTPUT = 'output_box'
}
