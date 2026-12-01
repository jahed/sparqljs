// Parses a JSON object, restoring `undefined` values
function parseJSON(string) {
  var object = JSON.parse(string);
  return /"\{undefined\}"/.test(string) ? restoreUndefined(object) : object;
}

// Recursively replace values of "{undefined}" by `undefined`
function restoreUndefined(object) {
  for (var key in object) {
    var item = object[key];
    if (typeof item === "object") object[key] = restoreUndefined(item);
    else if (item === "{undefined}") object[key] = undefined;
  }
  return object;
}

// Serializes a JSON object, preserving `undefined` values
function stringifyJSON(object) {
  return (
    JSON.stringify(
      object,
      function (_, value) {
        return value === undefined ? "{undefined}" : value;
      },
      2,
    ) + "\n"
  );
}

module.exports = { parseJSON, stringifyJSON };
