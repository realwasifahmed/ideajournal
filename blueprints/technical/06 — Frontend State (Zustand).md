authStore

    STORE authStore:
    state:
        user: null
        token: localStorage.getItem('token') || null
        isAuthenticated: false
        isLoading: false
        error: null
    
    actions:
        login(email, password):
            SET isLoading = true
            TRY:
                response = POST /api/auth/login { email, password }
                SET token = response.token
                SET user = response.user
                SET isAuthenticated = true
                localStorage.setItem('token', token)
            CATCH error:
                SET error = error.message
            FINALLY:
                SET isLoading = false
        
        register(email, password):
            SAME FLOW AS login BUT calls POST /api/auth/register
        
        logout():
            SET user = null
            SET token = null
            SET isAuthenticated = false
            localStorage.removeItem('token')
        
        fetchMe():
            IF NOT token: RETURN
            TRY:
                response = GET /api/auth/me (with Bearer token)
                SET user = response.user
                SET isAuthenticated = true
            CATCH:
                logout()

ideaStore

    STORE ideaStore:
    state:
        ideas: []
        currentIdea: null
        updates: []
        stats: { total: 0, active: 0, researching: 0, dropped: 0, paused: 0 }
        filters: { status: 'all', category: 'all', search: '' }
        isLoading: false
        error: null
    
    actions:
        fetchIdeas():
            SET isLoading = true
            query = buildQueryFrom(filters)
            response = GET /api/ideas?query
            SET ideas = response.ideas
            recalculateStats()
            SET isLoading = false
        
        fetchIdea(slug):
            SET isLoading = true
            response = GET /api/ideas/:slug
            SET currentIdea = response.idea
            SET isLoading = false
        
        createIdea(formData):
            response = POST /api/ideas (multipart/form-data)
            PUSH response.idea TO ideas
            recalculateStats()
        
        updateIdea(id, formData):
            response = PUT /api/ideas/:id
            UPDATE ideas array with response.idea
            IF currentIdea._id === id:
                SET currentIdea = response.idea
        
        dropIdea(id, dropReason):
            response = POST /api/ideas/:id/drop { dropReason }
            UPDATE ideas array
            SET currentIdea = response.idea
            recalculateStats()
        
        undropIdea(id):
            response = POST /api/ideas/:id/undrop
            UPDATE ideas array
            SET currentIdea = response.idea
            recalculateStats()
        
        deleteIdea(id):
            DELETE /api/ideas/:id
            REMOVE idea from ideas array
            recalculateStats()
        
        fetchUpdates(ideaId):
            response = GET /api/ideas/:ideaId/updates
            SET updates = response.updates
        
        createUpdate(ideaId, formData):
            response = POST /api/ideas/:ideaId/updates (multipart/form-data)
            UNSHIFT response.update TO updates
        
        updateUpdate(id, formData):
            response = PUT /api/updates/:id
            UPDATE updates array with response.update
        
        deleteUpdate(id):
            DELETE /api/updates/:id
            REMOVE update from updates array
        
        setFilters(newFilters):
            SET filters = { ...filters, ...newFilters }
            fetchIdeas()
        
        recalculateStats():
            SET stats = {
                total: ideas.length,
                active: ideas.filter(i => i.status === 'active').length,
                researching: ideas.filter(i => i.status === 'researching').length,
                dropped: ideas.filter(i => i.status === 'dropped').length,
                paused: ideas.filter(i => i.status === 'paused').length
            }

