// src/types/theme.ts
//https://chat.deepseek.com/a/chat/s/23e449e1-7c26-42a0-8a6d-1977a23ea9aa
export interface ThemeConfig {
  direction: 'ltr' | 'rtl';
  theme: 'light' | 'dark';
  layout: {
    width: 'fluid' | 'boxed';
    position: 'fixed' | 'scrollable';
  };
  topbar: {
    color: 'light' | 'dark' | 'brand';
  };
  menu: {
    color: 'light' | 'dark' | 'brand';
  };
  sidenav: {
    view: 'default' | 'compact' | 'thin' | 'hidden' | 'hover' | 'mobile';
  };
}