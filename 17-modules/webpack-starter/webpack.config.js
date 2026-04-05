// fileURLToPath converts a file URL (like file:///...) into a normal OS path string.
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";

// Export the webpack config as an ES module object (not module.exports).
export default {
  // "development" keeps output easier to debug, and with `build: "webpack"` this is the mode used when you run `npm run build`.
  mode: "development",
  // This is the first file webpack starts from when building your dependency graph.
  entry: "./src/index.js",
  // Output controls where webpack writes the built bundle.
  output: {
    // Older Node/CommonJS way:
    //   path.resolve(__dirname, "dist")
    // That works, but in ESM you usually have to recreate __dirname first.
    //
    // Modern ESM way:
    // 1) new URL("./dist", import.meta.url) creates a URL pointing to /dist next to this config file.
    // 2) fileURLToPath(...) converts that URL into a normal absolute file path webpack expects.
    path: fileURLToPath(new URL("./dist", import.meta.url)),
    // Name of the generated JavaScript bundle file.
    filename: "bundle.js",
  },
  devServer: {
    static: {
      // Yes, this should point at the built `dist` folder with an absolute path.
      directory: fileURLToPath(new URL("./dist", import.meta.url)),
    },
    // Yes, you can choose almost any free port; use one not already in use.
    port: 3003,
    // Opens your default browser automatically when the dev server starts.
    open: true,
    // Enables Hot Module Replacement (HMR), so updates apply without a full page refresh.
    hot: true,
    // Enables gzip compression for assets served by dev-server.
    compress: true,
    // Useful for SPA routing: unknown URLs fall back to index.html instead of 404.
    historyApiFallback: true,
  },
  module: {
    rules: [
      {
        // This rule handles any imported `.css` file.
        test: /\.css$/,
        // We replaced "style-loader" with `MiniCssExtractPlugin.loader`.
        // That means webpack now pulls CSS out into a separate output file instead of
        // injecting it into the page with a <style> tag at runtime.
        //
        // `style-loader` is still useful to understand:
        // it injects CSS into the page from JavaScript, which is common in development.
        // `MiniCssExtractPlugin.loader` is more common when you want a real CSS file in the build output.
        use: [MiniCssExtractPlugin.loader, "css-loader"],
        // `css-loader` still runs first and reads the CSS file so webpack can bundle it.
      },
      {
        // This rule is for JavaScript files.
        // When webpack sees a `.js` file, it can send it through Babel before bundling.
        test: /\.js$/,
        // Skip files inside node_modules.
        // Most installed packages are already in a usable format, and skipping them keeps builds faster.
        exclude: /node_modules/,
        use: {
          // `babel-loader` is the bridge between webpack and Babel.
          // Webpack finds the file, and this loader tells webpack to let Babel transform it.
          loader: "babel-loader",
          options: {
            // `@babel/preset-env` is the preset that decides which JS transforms to apply.
            // It helps convert newer JavaScript syntax into older syntax when needed for browser compatibility.
            presets: ["@babel/preset-env"],
          },
        },
      },
    ],
  },
  plugins: [
    // This plugin creates the separate CSS file used by `MiniCssExtractPlugin.loader`.
    // Without this plugin, webpack would know to extract CSS but would not know how to emit the CSS asset.
    new MiniCssExtractPlugin({
      // Name of the built CSS file written into `dist`.
      filename: "styles.css",
    }),
    // HtmlWebpackPlugin generates the HTML file webpack should output.
    // It uses your source template and writes the finished file into `dist`.
    new HtmlWebpackPlugin({
      // Page title used by the template/build output.
      title: "Webpack App",
      // Name of the HTML file webpack will create in the output folder.
      filename: "index.html",
      // Source HTML file webpack starts from before generating the final dist HTML.
      template: "./src/index.html",
    }),
  ],
};
