// Wildcard constructor
class Wildcard {
  termType = "Wildcard";
  value = "*";

  constructor() {
    return WILDCARD || this;
  }

  equals(other) {
    return other && this.termType === other.termType;
  }
}

// Wildcard singleton
var WILDCARD = Object.freeze(new Wildcard());

module.exports.Wildcard = Wildcard;
