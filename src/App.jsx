import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { useAuthStore } from '@/stores/useAuthStore'
import { useVisitorStore } from '@/stores/useVisitorStore'

import Layout from '@/components/layout/Layout'
import AdminLayout from '@/components/layout/AdminLayout'
import VisitorModal from '@/components/layout/VisitorModal'

import FeedPage from '@/components/feed/FeedPage'
import StoryPage from '@/pages/public/StoryPage'
import QuestionPage from '@/pages/public/QuestionPage'
import ResultsPage from '@/pages/public/ResultsPage'
import ThemesPage from '@/pages/public/ThemesPage'
import AskQuestionPage from '@/pages/public/AskQuestionPage'

import LoginPage from '@/pages/admin/LoginPage'
import DashboardPage from '@/pages/admin/DashboardPage'
import StoriesManager from '@/pages/admin/StoriesManager'
import QuestionsManager from '@/pages/admin/QuestionsManager'
import AnswersManager from '@/pages/admin/AnswersManager'
import AnalyticsPage from '@/pages/admin/AnalyticsPage'

export default function App() {
  const initAuth = useAuthStore((s) => s.initialize)
  const initVisitor = useVisitorStore((s) => s.initialize)

  useEffect(() => {
    initAuth()
    initVisitor()
  }, [initAuth, initVisitor])

  return (
    <HelmetProvider>
      <BrowserRouter>
        <VisitorModal />
        <Routes>
          {/* Pages publiques */}
          <Route element={<Layout />}>
            <Route path="/" element={<FeedPage />} />
            <Route path="/histoire/:slug" element={<StoryPage />} />
            <Route path="/question/:slug" element={<QuestionPage />} />
            <Route path="/reponse/:slug" element={<ResultsPage />} />
            <Route path="/themes" element={<ThemesPage />} />
            <Route path="/poser-une-question" element={<AskQuestionPage />} />
          </Route>

          {/* Admin */}
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="histoires" element={<StoriesManager />} />
            <Route path="questionnaires" element={<QuestionsManager />} />
            <Route path="reponses" element={<AnswersManager />} />
            <Route path="analytics" element={<AnalyticsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  )
}
