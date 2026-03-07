import { BrowserRouter, Routes, Route, Navigate, HashRouter } from 'react-router-dom'
import Sidebar from './sidebar'
import ComparePage from './ComparePage'
import SpellCheck from './SpellCheck'
import SpeechToText from './SpeechToText'
import TextToSpeech from './TextToSpeech'
import PdfConvert from './PdfConvert'
import './App.css'

function App() {
  return (
    <HashRouter>
      <div className="app-container">
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/compare" replace />} />

            <Route path="/compare" element={<ComparePage />} />
            <Route path="/spell" element={<SpellCheck />} />
            <Route path="/speech-to-text" element={<SpeechToText />} />
            <Route path="/text-to-speech" element={<TextToSpeech />} />
            <Route path="/pdf" element={<PdfConvert />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}

export default App