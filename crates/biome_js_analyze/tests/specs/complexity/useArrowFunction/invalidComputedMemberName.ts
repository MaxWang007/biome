/* should generate diagnostics */
// https://github.com/biomejs/biome/issues/13128
// `this` below belongs to the member, the constructor, the static block, or a
// nested function. The enclosing function expression can still be an arrow function.

const methodBody = function () {
    return class {
        greet() {
            return this;
        }
    };
};

const methodParameter = function () {
    return class {
        greet(value = this.fallback) {
            return value;
        }
    };
};

const setterBody = function () {
    return class {
        set greet(value) {
            this.value = value;
        }
    };
};

const objectMethodBody = function () {
    return {
        greet() {
            return this;
        },
    };
};

const constructorBody = function () {
    return class {
        constructor() {
            this.x = 1;
        }
    };
};

const staticBlock = function () {
    return class {
        static {
            this.x = 1;
        }
    };
};

const nestedFunctionInKey = function () {
    return class {
        [function () {
            return this;
        }]() {
            return "hello";
        }
    };
};

const plainFunctionInKey = function () {
    return class {
        [function () {
            return "name";
        }]() {
            return 0;
        }
    };
};

const nestedClassInBody = function () {
    return class {
        method() {
            return class {
                [this.name]() {
                    return "hello";
                }
            };
        }
    };
};

const innerFunction = function () {
    return class {
        [this.methodName]() {
            return function () {
                return 0;
            };
        }
    };
};
