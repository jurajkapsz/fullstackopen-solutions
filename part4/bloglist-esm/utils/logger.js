export function info(...messages) {
  if (process.env.NODE_ENV !== "test") {
    console.log(...messages);
  }
}

export function error(...messages) {
  if (process.env.NODE_ENV !== "test") {
    console.error(...messages);
  }
}
