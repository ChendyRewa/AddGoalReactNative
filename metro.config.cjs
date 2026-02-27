// const { getDefaultConfig } = require("expo/metro-config");
// const { withNativeWind } = require("nativewind/metro");
// const { pathToFileURL } = require("url");
// const path = require("path");

// // 1. Get the default Expo config
// const config = getDefaultConfig(__dirname);
// //console.log(config);
// // 2. Resolve the ABSOLUTE path to your CSS file
// const absoluteCssPath = path.resolve(__dirname, "global.css");
// console.log("absoluteCssPath", absoluteCssPath);
// // 3. Convert that path to a file:// URL string (this is the magic fix)
// //const cssFileUrl = pathToFileURL(absoluteCssPath).href;

// //console.log("cssFileUrl", pathToFileURL(absoluteCssPath).href);

// // 4. Wrap the config using the URL version of the path
// module.exports = withNativeWind(config);
