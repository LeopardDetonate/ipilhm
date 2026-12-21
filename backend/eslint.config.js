// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import js from "@eslint/js";
import globals from "globals";

export default [
	{ ignores: ["node_modules"] },
	{
		files: ["**/*.js"],
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			globals: { ...globals.node },
		},
		rules: {
			...js.configs.recommended.rules,
			"no-unused-vars": [
				"warn",
				{ argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
			],
		},
	},
];
