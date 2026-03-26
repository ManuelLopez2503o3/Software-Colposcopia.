module.exports = {
  packagerConfig: {
    asar: true, // Desactivar ASAR para asegurarnos de que node_modules se incluya correctamente
    darwinDarkModeSupport: false, // Soporte para macOS oscuro
    icon: "assets/icons/logo-prazise", // <-- Agregar esta línea, sin extensión
    osxSign: {
      hardenedRuntime: true,
      entitlements: "./entitlements.plist",
      "entitlements-inherit": "./entitlements.plist",
      minimumSystemVersion: "10.15.0", // Compatible con macOS 10.15+
    },
  },
  rebuildConfig: {},
  makers: [
    {
      name: "@electron-forge/maker-squirrel", // Para Windows
      config: {},
    },
    {
      name: "@electron-forge/maker-zip", // Para macOS, pero no es el instalador ideal
      platforms: ["darwin"],
    },
    {
      name: "@electron-forge/maker-deb", // Para Linux
      config: {},
    },
    {
      name: "@electron-forge/maker-rpm", // Para Linux
      config: {},
    },
    {
      name: "@electron-forge/maker-dmg", // 📦 Instalador DMG para macOS
      config: {
        format: "ULFO", // Formato del DMG
      },
    },
  ],
  plugins: [],
};
