import { Routes, Route } from "react-router-dom";
import {Navigation} from "./components/Navigation/Navigation"
import {QRCodeGenerator} from "./components/Qeneration/QRCodeGenerator"
import {QRCodeScanner} from "./components/Scan/QRCodeScanner"
import { GenerateHistory } from "./components/GenerateHistory";
import { ScanHistory } from "./components/ScanHistory";

export const Layout = () => {
   return (
        <div>
            <Navigation />

            <Routes>
                <Route path="/generate" element={<QRCodeGenerator />} />
                <Route path="/scan" element={<QRCodeScanner />} />
                <Route path="/scanHistory" element={<ScanHistory />} />
                <Route path="/generateHistory" element={<GenerateHistory />} />
            </Routes>
        </div>
   );
}