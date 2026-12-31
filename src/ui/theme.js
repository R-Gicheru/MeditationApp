// READY-MADE: colours for light and dark mode.
import { createContext, useContext } from 'react';

export const LIGHT = { bg: '#F4F6F3', card: '#FFFFFF', text: '#1F2D2A', soft: '#5C6B66', accent: '#2F6F62', onAccent: '#FFFFFF', line: '#D5DDD8', error: '#B3261E' };
export const DARK = { bg: '#121A18', card: '#1D2825', text: '#EAF1EE', soft: '#A5B5AF', accent: '#7CC4B3', onAccent: '#0E1B18', line: '#33423D', error: '#FFB4AB' };

export const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);
