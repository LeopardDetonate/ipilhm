// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AuthProvider } from "./auth/AuthProvider";
import ContextProvider from "./MainDashboard/contexts/ContextProvider";
import App from "./App";

export function render(url = "/") {
	return renderToString(
		<AuthProvider>
			<StaticRouter location={url}>
				<ContextProvider>
					<App />
				</ContextProvider>
			</StaticRouter>
		</AuthProvider>
	);
}
