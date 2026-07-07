function info(...messages) {
  console.log(...messages);
}

function error(...messages) {
  console.error(...messages);
}

module.exports = { info, error };
