import "./globals.css"; import {AuthProvider} from "@/components/AuthProvider";
export const metadata={title:"PathPilot AI",description:"AI-powered career and skill development platform"};
export default function RootLayout({children}){return <html lang="en"><body><AuthProvider>{children}</AuthProvider></body></html>}