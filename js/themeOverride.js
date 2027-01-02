themeOverride = "";

const changeTheme = (theme) => {
    sessionStorage.setItem("juneyThemeOverride", theme);
    themeOverride = theme;
    applyTheme();
}

const applyTheme = () => {
    document.body.className = themeOverride;
}

if(sessionStorage.getItem("juneyThemeOverride")){
    themeOverride = sessionStorage.getItem("juneyThemeOverride");
    applyTheme();
}
