import { resolve } from '../vite.config.ts';

// Не подключаем оболочку /monkey/ и не копируем public/landing в документацию.
export default { resolve, publicDir: false, esbuild: { target: 'es2022' } };
