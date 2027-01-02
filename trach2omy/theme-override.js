//as always anything stupid is property of juney :3
//which in this case is this entire file

themeOverride = "";
themeList = [];

const unlockTheme = (theme) => {
    console.log(theme)
    themeList.push(theme);
}

const changeTheme = (theme) => {
    sessionStorage.setItem("tracheotomyThemeOverride", theme);
    themeOverride = theme;
    applyTheme();
}

const applyTheme = () => {
    document.body.className = themeOverride;
}

if(sessionStorage.getItem("tracheotomyThemeOverride") != (null || "")){
    themeOverride = sessionStorage.getItem("tracheotomyThemeOverride");
    applyTheme();
}
