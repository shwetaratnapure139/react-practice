import DefaultExportComponent from "./DefaultExport"
import InlineExport from "./InlineExport"
import { Footer, Header } from "./MultipleNamedExport"
import { NamedExportComponent } from "./NamedExport"


function App() {
  

  return (
    <>
      <DefaultExportComponent/>
      <NamedExportComponent/>
    <Header/>
    <Footer/>
    <InlineExport/>

    </>
  )
}

export default App
