import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    name: string;
    background: string;
    text: string;
    font: string;
    layout: string;
  }
}
