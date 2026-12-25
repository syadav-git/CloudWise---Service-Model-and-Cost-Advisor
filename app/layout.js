import Shell from "../components/Shell.js";
import "./globals.css";
export const metadata = { title: "CloudWise – Service Model and Cost Advisor" };
export default function Layout({ children }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
