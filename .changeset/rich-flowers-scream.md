---
"@biomejs/biome": patch
---

Fixed [#13128](https://github.com/biomejs/biome/issues/13128): [`useArrowFunction`](https://biomejs.dev/linter/rules/use-arrow-function/) no longer reports a function expression that uses `this`, `arguments`, or `new.target` in the computed name of a class or object method, getter, or setter, or in a decorator on a class method. Those expressions are evaluated when the class or object is created, so the previous safe fix changed which value they saw.

```js
const factory = {
	makeClass: function () {
		return class {
			[this.methodName]() {
				return "hello";
			}
		};
	},
};
```
