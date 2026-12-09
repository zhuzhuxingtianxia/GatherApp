
//路径别名配置
const aliasConfig = {
  root: ['./'],
  alias: {
    '@': './src',
    '@components': './src/components',
    '@pages': './src/pages',
    '@utils': './src/utils',
    '@assets': './src/assets',
    // '@styles': './app/styles',
    // '@config': './app/config',
    // '@hooks': './app/hooks',
    '@services': './src/services',
  }
}

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['module-resolver', aliasConfig],
    'react-native-worklets/plugin',
  ]
};
