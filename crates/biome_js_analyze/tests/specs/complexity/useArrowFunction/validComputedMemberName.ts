/* should not generate diagnostics */
// https://github.com/biomejs/biome/issues/13128

const classMethod = function () {
    return class {
        [this.methodName]() {
            return "hello";
        }
    };
};

const classGetter = function () {
    return class {
        get [this.methodName]() {
            return "hello";
        }
    };
};

const classSetter = function () {
    return class {
        set [this.methodName](value) {
            this.value = value;
        }
    };
};

const staticMethod = function () {
    return class {
        static [this.methodName]() {
            return "hello";
        }
    };
};

const objectMethod = function () {
    return {
        [this.methodName]() {
            return "hello";
        },
    };
};

const objectGetter = function () {
    return {
        get [this.methodName]() {
            return "hello";
        },
    };
};

const objectSetter = function () {
    return {
        set [this.methodName](value) {
            this.value = value;
        },
    };
};

const classArguments = function () {
    return class {
        [arguments[0]]() {
            return "hello";
        }
    };
};

const objectArguments = function () {
    return {
        [arguments[0]]() {
            return "hello";
        },
    };
};

const classNewTarget = function () {
    return class {
        [new.target]() {
            return "hello";
        }
    };
};

const arrowInKey = function () {
    return class {
        [(() => this.methodName)()]() {
            return "hello";
        }
    };
};

const nestedClassInKey = function () {
    return class {
        [(() => class {
            [this.inner]() {
                return "hello";
            }
        })()]() {
            return "hello";
        }
    };
};

const decorator = function () {
    return class {
        @this.decorate
        method() {
            return "hello";
        }
    };
};
