import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { ProgressProvider } from './context/ProgressContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Cheatsheet from './pages/Cheatsheet'
import PromptOlusturucu from './pages/araclar/PromptOlusturucu'
import ClaudeMdSablonlari from './pages/araclar/ClaudeMdSablonlari'
import Notlar from './pages/araclar/Notlar'
import BonusBilgiler from './pages/BonusBilgiler'

// Seviye 0
import ApiNedir from './pages/seviye0/ApiNedir'
import TerminalGit from './pages/seviye0/TerminalGit'
import ContextPrompt from './pages/seviye0/ContextPrompt'

// Seviye 1
import Kurulum from './pages/seviye1/Kurulum'
import ClaudeMd from './pages/seviye1/ClaudeMd'
import TemelKomutlar from './pages/seviye1/TemelKomutlar'

// Seviye 2
import PlanMode from './pages/seviye2/PlanMode'
import PromptMuhendisligi from './pages/seviye2/PromptMuhendisligi'
import Skills from './pages/seviye2/Skills'

// Seviye 3
import Mcp from './pages/seviye3/Mcp'
import SubAgents from './pages/seviye3/SubAgents'

// Seviye 4
import Hooks from './pages/seviye4/Hooks'
import Cicd from './pages/seviye4/Cicd'

// Seviye 5
import Guvenlik from './pages/seviye5/Guvenlik'
import Takim from './pages/seviye5/Takim'

// Deploy & Para Kazanma
import Ajansi from './pages/para/Ajansi'
import Saas from './pages/para/Saas'
import Lansman from './pages/para/Lansman'

// Uygulamaya Koy
import GitEntegrasyonu from './pages/uygula/GitEntegrasyonu'
import CanliKontrol from './pages/uygula/CanliKontrol'
import Deploy from './pages/uygula/Deploy'
import Claudeignore from './pages/uygula/Claudeignore'

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="cheatsheet" element={<Cheatsheet />} />

              {/* Seviye 0 */}
              <Route path="seviye/0/api-nedir" element={<ApiNedir />} />
              <Route path="seviye/0/terminal-git" element={<TerminalGit />} />
              <Route path="seviye/0/context-prompt" element={<ContextPrompt />} />

              {/* Seviye 1 */}
              <Route path="seviye/1/kurulum" element={<Kurulum />} />
              <Route path="seviye/1/claude-md" element={<ClaudeMd />} />
              <Route path="seviye/1/temel-komutlar" element={<TemelKomutlar />} />

              {/* Seviye 2 */}
              <Route path="seviye/2/plan-mode" element={<PlanMode />} />
              <Route path="seviye/2/prompt-muhendisligi" element={<PromptMuhendisligi />} />
              <Route path="seviye/2/skills" element={<Skills />} />

              {/* Seviye 3 */}
              <Route path="seviye/3/mcp" element={<Mcp />} />
              <Route path="seviye/3/sub-agents" element={<SubAgents />} />

              {/* Seviye 4 */}
              <Route path="seviye/4/hooks" element={<Hooks />} />
              <Route path="seviye/4/cicd" element={<Cicd />} />

              {/* Seviye 5 */}
              <Route path="seviye/5/guvenlik" element={<Guvenlik />} />
              <Route path="seviye/5/takim" element={<Takim />} />

              {/* Deploy & Para Kazanma */}
              <Route path="para/ajansi" element={<Ajansi />} />
              <Route path="para/saas" element={<Saas />} />
              <Route path="para/lansman" element={<Lansman />} />

              {/* Uygulamaya Koy */}
              <Route path="uygula/git-entegrasyonu" element={<GitEntegrasyonu />} />
              <Route path="uygula/canli-kontrol" element={<CanliKontrol />} />
              <Route path="uygula/deploy" element={<Deploy />} />
              <Route path="uygula/claudeignore" element={<Claudeignore />} />

              <Route path="araclar/prompt-olusturucu" element={<PromptOlusturucu />} />
              <Route path="araclar/claude-md-sablonlari" element={<ClaudeMdSablonlari />} />
              <Route path="araclar/notlar" element={<Notlar />} />
              <Route path="bonus" element={<BonusBilgiler />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </ThemeProvider>
  )
}
