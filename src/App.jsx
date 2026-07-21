import React from "react";
import { GlobalStyle } from "./components/GlobalStyle";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { PageRouter } from "./pages/PageRouter";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { RouteProvider } from "./context/RouteContext";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";

function AppShell() {
  return (
    <div style={{ position: "relative" }}>
      <GlobalStyle />
      <div className="lf-bg-grid" />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <main>
          <PageRouter />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <RouteProvider>
          <AuthProvider>
            <DataProvider>
              <AppShell />
            </DataProvider>
          </AuthProvider>
        </RouteProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
