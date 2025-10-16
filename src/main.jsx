import { createRoot } from 'react-dom/client'
import React from "react"
import { BrowserRouter } from "react-router-dom";
import {Layout} from "./Layout"

createRoot(document.getElementById('root')).render(
<BrowserRouter>
  <Layout />
</BrowserRouter>
)
