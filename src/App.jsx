import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import ComparePage from './ComparePage'
import SpellCheck from './SpellCheck'
import SpeechToText from './SpeechToText'
import TextToSpeech from './TextToSpeech'
import PdfConvert from './PdfConvert'
import './App.css'

function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  )
}

export default App