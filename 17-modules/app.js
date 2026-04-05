// NPM / Node Package manager

// npmjs.com
// - repository for over a million repositories you can install with npm
// - also has information on the module & how to use it

// creating a node.js application:
// npm init - creates a package.json file
// npm init -y - creates package.json file with default values for package.json
// package.json:
//   Project name, version, scripts
//   Dependency (packages installed / used for the project) ranges (not exact versions)
//   Module system ("type": "module" vs CommonJS)
//   Entry points (main, exports) - tells Node / bundlers where to start (i.e. "main": "index.js")
//   Tooling config (sometimes)

// installing a package (like axios)
// npm i axios
// creates:
// package-lock.json:
//   which is an exact, reproducible dependency tree - exact versions installed (1.6.3, not ^1.6.0)
//   Full dependency graph (dependencies of dependencies)
//   Integrity hashes
//   Resolved URLs (the exact download location npm used for a package tarball)

// node_modules file - tracks the dependencies of the dependency we installed, so in our case:   "dependencies": {"axios": "^1.13.5"} (don't push to github / or anywhere - local only)

// global npm installs
// npm i -g to install a package globally so you can run that package anywhere, rarely used.

// npm i -D to install dev packages, packages that you don't use in production, just in development
// npm i -D nodemon

// "scripts" in package.json, can be used to define and run repeatable project commands.
//   npm start → special case
//   Everything else → npm run <script-name>

import axios from "axios";
// const axios = require('axios'); is CommonJS equivalent

async function getPost() {
  const res = await axios.get("https://jsonplaceholder.typicode.com/posts/1"); // axios includes the data on the res object
  console.log(res.data);
}

getPost();
