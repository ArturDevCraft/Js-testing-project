const path = require('path');
// importuję bibliotekę [path] z [node.js]
const Dotenv = require('dotenv-webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
	entry: {
		GitHubSDK: './src/GitHubSDK.js',
		app: './src/app.js',
	},
	// definiuję plik wejściowy

	output: {
		path: path.resolve(__dirname, 'build'),
		// definiuję ścieżkę wyjściową

		filename: '[name].min.js',
		// definiuję nazwę pliku wyjściowego
	},

	module: {
		rules: [
			{
				test: /\.js&/,
				exclude: /node_modules/,
				use: 'babel-loader',
			},
		],
		// obecnie brak dodatkowych ustawień
	},
	devServer: {
		static: [
			{
				directory: path.join(__dirname, 'assets'),
				publicPath: '/assets',
			},
		],
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: './src/index.html',
			// wskazuję plik źródłowy

			filename: 'index.html',
			// określam nazwę dla pliku
		}),
		new Dotenv(),
	],
	mode: process.env.NODE_ENV || 'development',
};
// eksportuję ustawienia dla webpacka
