import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {metadataBase:new URL("https://sreventplanner.com"),title:{default:"SR Events | Thoughtful Event Planning in Connecticut",template:"%s | SR Events"},description:"SR Events creates thoughtfully designed weddings, milestone parties and cultural celebrations across Connecticut.",openGraph:{title:"SR Events — Celebrations, beautifully considered",description:"Thoughtful event planning and design across Connecticut.",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
