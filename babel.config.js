module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      'babel-preset-expo',   // Expo preset (includes JSX + Flow support)
      '@babel/preset-react', // ensure JSX support
      '@babel/preset-flow',  // ensure Flow type support
    ],
  };
};
