"use strict";

const wasmBase64 = "AGFzbQEAAAABEQJgBXx8fHx8AXxgA3x8fwF/AwMCAAEHIAISaW50ZWdyYXRlX3Bvc2l0aW9uAAAHY2FuX2hpdAABClMCJAEBfCAAIAEgAqKgIgUgA2MEfCADBSAFIARkBHwgBAUgBQsLCywAIABEAAAAAAAAMEBkIABEAAAAAAAAXEBjcSABRAAAAAAAAFdAY3EgAkVxCw==";

function loadWasm() {
  const wasmBytes = Uint8Array.from(atob(wasmBase64), (character) => character.charCodeAt(0));
  return WebAssembly.instantiate(wasmBytes).then(({ instance }) => instance.exports);
}
