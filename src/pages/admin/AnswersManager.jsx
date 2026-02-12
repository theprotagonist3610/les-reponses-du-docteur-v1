import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function AnswersManager() {
  const [questions, setQuestions] = useState([])
  const [selectedQuestion, setSelectedQuestion] = useState(null)
  const [answerContent, setAnswerContent] = useState('')
  const [mediaUrl, setMediaUrl] = useState('')
  const [existingAnswer, setExistingAnswer] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    supabase
      .from('questions')
      .select('*, stories(title)')
      .order('created_at', { ascending: false })
      .then(({ data }) => setQuestions(data || []))
  }, [])

  useEffect(() => {
    if (selectedQuestion) {
      supabase
        .from('doctor_answers')
        .select('*')
        .eq('question_id', selectedQuestion.id)
        .single()
        .then(({ data }) => {
          if (data) {
            setExistingAnswer(data)
            setAnswerContent(data.answer_content)
            setMediaUrl(data.media_url || '')
          } else {
            setExistingAnswer(null)
            setAnswerContent('')
            setMediaUrl('')
          }
        })
    }
  }, [selectedQuestion])

  const handleSave = async (publish = false) => {
    setSaving(true)
    const payload = {
      question_id: selectedQuestion.id,
      answer_content: answerContent,
      media_url: mediaUrl || null,
      ...(publish ? { published_at: new Date().toISOString() } : {}),
    }

    if (existingAnswer) {
      await supabase.from('doctor_answers').update(payload).eq('id', existingAnswer.id)
    } else {
      await supabase.from('doctor_answers').insert(payload)
    }

    setSaving(false)
    alert(publish ? 'Réponse publiée !' : 'Brouillon sauvegardé.')
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Réponses du Docteur</h1>

      <div className="mb-6 space-y-2">
        {questions.map((q) => (
          <button
            key={q.id}
            onClick={() => setSelectedQuestion(q)}
            className={`block w-full rounded-lg px-4 py-3 text-left transition-colors cursor-pointer border-none ${
              selectedQuestion?.id === q.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-foreground hover:bg-muted border border-border'
            }`}
          >
            <p className="font-medium">{q.question_text}</p>
            <p className={`text-sm ${selectedQuestion?.id === q.id ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
              {q.stories?.title}
            </p>
          </button>
        ))}
      </div>

      {selectedQuestion && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Réponse pour : {selectedQuestion.question_text}
          </h2>

          <textarea
            value={answerContent}
            onChange={(e) => setAnswerContent(e.target.value)}
            placeholder="Rédigez la réponse du Docteur (supporte le markdown)..."
            rows={8}
            className="mb-4 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none"
          />

          <input
            placeholder="URL d'une image (optionnel)"
            value={mediaUrl}
            onChange={(e) => setMediaUrl(e.target.value)}
            className="mb-4 w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
          />

          <div className="flex gap-2">
            <button
              onClick={() => handleSave(false)}
              disabled={saving}
              className="rounded-lg bg-muted px-6 py-2 font-medium text-muted-foreground cursor-pointer border-none disabled:opacity-50"
            >
              Sauvegarder brouillon
            </button>
            <button
              onClick={() => handleSave(true)}
              disabled={saving}
              className="rounded-lg bg-primary px-6 py-2 font-medium text-primary-foreground cursor-pointer border-none disabled:opacity-50"
            >
              Publier la réponse
            </button>
          </div>

          {existingAnswer?.published_at && (
            <p className="mt-3 text-sm text-muted-foreground">
              Publiée le {new Date(existingAnswer.published_at).toLocaleDateString('fr-FR')}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
