import { useEffect, useState } from 'react'
import { useStoryStore } from '@/stores/useStoryStore'
import { supabase } from '@/lib/supabase'

export default function StoriesManager() {
  const { stories, loading, fetchStories, createStory, updateStory, deleteStory } = useStoryStore()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', slug: '', description: '', theme: '', status: 'draft' })

  useEffect(() => {
    fetchStories('draft')
    fetchStories('published')
  }, [fetchStories])

  const allStories = stories

  const resetForm = () => {
    setForm({ title: '', slug: '', description: '', theme: '', status: 'draft' })
    setEditing(null)
  }

  const handleSave = async () => {
    if (editing) {
      await updateStory(editing, form)
    } else {
      await createStory(form)
    }
    resetForm()
    fetchStories('draft')
    fetchStories('published')
  }

  const handleEdit = (story) => {
    setEditing(story.id)
    setForm({
      title: story.title,
      slug: story.slug,
      description: story.description || '',
      theme: story.theme || '',
      status: story.status,
    })
  }

  const handleCoverUpload = async (storyId, file) => {
    const ext = file.name.split('.').pop()
    const path = `covers/${storyId}.${ext}`
    const { error } = await supabase.storage.from('images').upload(path, file, { upsert: true })
    if (error) return alert('Erreur upload: ' + error.message)

    const { data: { publicUrl } } = supabase.storage.from('images').getPublicUrl(path)
    await updateStory(storyId, { cover_image_url: publicUrl })
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Gestion des histoires</h1>

      <div className="mb-8 rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-semibold">{editing ? 'Modifier' : 'Nouvelle histoire'}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            placeholder="Titre"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none"
          />
          <input
            placeholder="Slug (URL)"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            className="rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none"
          />
          <input
            placeholder="Thème"
            value={form.theme}
            onChange={(e) => setForm({ ...form, theme: e.target.value })}
            className="rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none"
          >
            <option value="draft">Brouillon</option>
            <option value="published">Publié</option>
            <option value="completed">Terminé</option>
          </select>
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className="rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none sm:col-span-2 resize-none"
          />
        </div>
        <div className="mt-4 flex gap-2">
          <button
            onClick={handleSave}
            className="rounded-lg bg-primary px-6 py-2 font-medium text-primary-foreground cursor-pointer border-none"
          >
            {editing ? 'Mettre à jour' : 'Créer'}
          </button>
          {editing && (
            <button
              onClick={resetForm}
              className="rounded-lg bg-muted px-6 py-2 font-medium text-muted-foreground cursor-pointer border-none"
            >
              Annuler
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <p className="text-muted-foreground">Chargement...</p>
      ) : (
        <div className="space-y-3">
          {allStories.map((story) => (
            <div
              key={story.id}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center gap-4">
                {story.cover_image_url && (
                  <img src={story.cover_image_url} alt="" className="h-12 w-12 rounded-lg object-cover" />
                )}
                <div>
                  <h3 className="font-semibold">{story.title}</h3>
                  <p className="text-sm text-muted-foreground">/{story.slug} — {story.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <label className="cursor-pointer rounded-lg bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted/80">
                  Image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files[0] && handleCoverUpload(story.id, e.target.files[0])}
                  />
                </label>
                <button
                  onClick={() => handleEdit(story)}
                  className="rounded-lg bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground cursor-pointer border-none"
                >
                  Modifier
                </button>
                <button
                  onClick={() => { if (confirm('Supprimer ?')) deleteStory(story.id) }}
                  className="rounded-lg bg-destructive px-3 py-1.5 text-sm font-medium text-destructive-foreground cursor-pointer border-none"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
