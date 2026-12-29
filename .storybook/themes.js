const key = 'coral.storybook.theme';

export function componentTheme() {
    try {
        return localStorage.getItem(key) === 'dark' ? 'dark' : 'light';
    } catch {
        return 'light';
    }
}

export function saveComponentTheme(theme) {
    try {
        localStorage.setItem(key, theme);
    } catch {
        // Без доступа к хранилищу выбор действует до перезагрузки.
    }
}
