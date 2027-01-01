//as always anything stupid is property of juney :3
//which in this case is this entire file

themeOverride = "";
themeList = [];

const unlockTheme = (theme) => {
    themeList.push(theme);
}

const changeTheme = (theme) => {
    themeOverride = theme;
    applyTheme();
}

const applyTheme = () => {
    document.body.className = themeOverride;
}

