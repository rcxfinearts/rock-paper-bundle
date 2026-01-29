module.exports = {
  mode: 'development',
  entry: './code/main.js',
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(woff2?|png)$/i,
        type: 'asset/resource',
      },
    ]
  },
  devServer: {
    port: 4001,
    host: '0.0.0.0',
    static: './',
  }
}