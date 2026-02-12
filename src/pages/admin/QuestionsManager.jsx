import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function QuestionsManager() {
  const [stories, setStories] = useState([])
  const [questions, setQuestions] = useState([])
  const [selectedStory, setSelectedStory] = useState('')
  const [form, setForm] = useState({ question_text: '', question_type: 'mcq_single', is_active: true })
  const [options, setOptions] = useState(['', ''])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    supabase.from('stories').select('id, title, slug').order('created_at', { ascending: false })
      .then(({ data }) => setStories(data || []))
  }, [])

  useEffect(() => {
    if (selectedStory) loadQuestions()
  }, [selectedStory])

  const loadQuestions = async () => {
    const { data } = await supabase
      .from('questions')
      .select('*, question_options(*)')
      .eq('story_id', selectedStory)
      .order('created_at', { ascending: false })
    setQuestions(data || [])
  }

  const handleSave = async () => {
    if (editing) {
      await supabase.from('questions').update({
        question_text: form.question_text,
        question_type: form.question_type,
        is_active: form.is_active,
      }).eq('id', editing)

      await supabase.from('question_options').delete().eq('question_id', editing)
      if (form.question_type !== 'open') {
        await supabase.from('question_options').insert(
          options.filter(Boolean).map((text, i) => ({
            question_id: editing,
            option_text: text,
            order: i,
          }))
        )
      }
    } else {
      const { data: q } = await supabase.from('questions').insert({
        story_id: selectedStory,
        question_text: form.question_text,
        question_type: form.question_type,
        is_active: form.is_active,
      }).select().single()

      if (q && form.question_type !== 'open') {
        await supabase.from('question_options').insert(
          options.filter(Boolean).map((text, i) => ({
            question_id: q.id,
            option_text: text,
            order: i,
          }))
        )
      }
    }

    setForm({ question_text: '', question_type: 'mcq_single', is_active: true })
    setOptions(['', ''])
    setEditing(null)
    loadQuestions()
  }

  const handleEdit = (q) => {
    setEditing(q.id)
    setForm({ question_text: q.question_text, question_type: q.question_type, is_active: q.is_active })
    setOptions(q.question_options?.map((o) => o.option_text) || ['', ''])
  }

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette question ?')) return
    await supabase.from('question_options').delete().eq('question_id', id)
    await supabase.from('questions').delete().eq('id', id)
    loadQuestions()
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Gestion des questionnaires</h1>

      <select
        value={selectedStory}
        onChange={(e) => setSelectedStory(e.target.value)}
        className="mb-6 w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none"
      >
        <option value="">Sélectionner une histoire</option>
        {stories.map((s) => (
          <option key={s.id} value={s.id}>{s.title}</option>
        ))}
      </select>

      {selectedStory && (
        <>
          <div className="mb-8 rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold">{editing ? 'Modifier' : 'Nouvelle question'}</h2>
            <div className="space-y-4">
              <textarea
                placeholder="Texte de la question"
                value={form.question_text}
                onChange={(e) => setForm({ ...form, question_text: e.target.value })}
                rows={3}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none resize-none"
              />
              <div className="flex gap-4">
                <select
                  value={form.question_type}
                  onChange={(e) => setForm({ ...form, question_type: e.target.value })}
                  className="rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="mcq_single">QCM choix unique</option>
                  <option value="mcq_multiple">QCM choix multiple</option>
                  <option value="open">Réponse ouverte</option>
                </select>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  />
                  Active
                </label>
              </div>

              {form.question_type !== 'open' && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Options :</p>
                  {options.map((opt, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        placeholder={`Option ${i + 1}`}
                        value={opt}
                        onChange={(e) => {
                          const next = [...options]
                          next[i] = e.target.value
                          setOptions(next)
                        }}
                        className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none"
                      />
                      {options.length > 2 && (
                        <button
                          onClick={() => setOptions(options.filter((_, j) => j !== i))}
                          className="rounded-lg bg-destructive px-3 py-2 text-sm text-destructive-foreground cursor-pointer border-none"
                        >
                          X
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={() => setOptions([...options, ''])}
                    className="rounded-lg bg-muted px-4 py-2 text-sm font-medium text-muted-foreground cursor-pointer border-none"
                  >
                    + Ajouter une option
                  </button>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="rounded-lg bg-primary px-6 py-2 font-medium text-primary-foreground cursor-pointer border-none"
                >
                  {editing ? 'Mettre à jour' : 'Créer'}
                </button>
                {editing && (
                  <button
                    onClick={() => { setEditing(null); setForm({ question_text: '', question_type: 'mcq_single', is_active: true }); setOptions(['', '']) }}
                    className="rounded-lg bg-muted px-6 py-2 font-medium text-muted-foreground cursor-pointer border-none"
                  >
                    Annuler
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {questions.map((q) => (
              <div key={q.id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{q.question_text}</p>
                    <p className="text-sm text-muted-foreground">
                      {q.question_type} — {q.is_active ? 'Active' : 'Inactive'}
                    </p>
                    {q.question_options?.length > 0 && (
                      <ul className="mt-2 space-y-1">
                        {q.question_options.map((o) => (
                          <li key={o.id} className="text-sm text-muted-foreground">- {o.option_text}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(q)}
                      className="rounded-lg bg-secondary px-3 py-1.5 text-sm text-secondary-foreground cursor-pointer border-none"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(q.id)}
                      className="rounded-lg bg-destructive px-3 py-1.5 text-sm text-destructive-foreground cursor-pointer border-none"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
