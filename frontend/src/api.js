const API_BASE_URL = 'http://localhost:5000/api'

async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  }

  try {
    const response = await fetch(url, config)

    let data = {}

    try {
      data = await response.json()
    } catch {
      data = {}
    }

    if (!response.ok) {
      throw new Error(
        data.error || `Request failed with status ${response.status}`
      )
    }

    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}


/* =========================================================
   AUTH API
   ========================================================= */

export const authAPI = {

  register: async (name, email, password) => {
    return apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name,
        email,
        password
      })
    })
  },

  login: async (email, password) => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password
      })
    })
  }

}


/* =========================================================
   USER API
   ========================================================= */

export const userAPI = {

  getUser: async (userId) => {
    return apiCall(`/user/${userId}`)
  },

  updateUser: async (userId, updates) => {
    return apiCall(`/user/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    })
  },

  changePassword: async (
    userId,
    currentPassword,
    newPassword
  ) => {
    return apiCall(`/user/${userId}/password`, {
      method: 'PUT',
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword
      })
    })
  }

}


/* =========================================================
   ASSESSMENT API
   ========================================================= */

export const assessmentAPI = {

  submit: async (userId, responses) => {
    return apiCall('/assessment/submit', {
      method: 'POST',
      body: JSON.stringify({
        user_id: userId,
        responses
      })
    })
  },

  getHistory: async (userId) => {
    return apiCall(`/assessment/history/${userId}`)
  }

}


/* =========================================================
   CHAT API
   ========================================================= */

export const chatAPI = {

  sendMessage: async (userId, text) => {
    return apiCall('/chat/message', {
      method: 'POST',
      body: JSON.stringify({
        user_id: userId,
        text
      })
    })
  },

  getHistory: async (userId) => {
    return apiCall(`/chat/history/${userId}`)
  },

  clearHistory: async (userId) => {
    return apiCall(`/chat/clear/${userId}`, {
      method: 'DELETE'
    })
  }

}


/* =========================================================
   JOURNAL API
   ========================================================= */

export const journalAPI = {

  createEntry: async (userId, text, mood) => {
    return apiCall('/journal', {
      method: 'POST',
      body: JSON.stringify({
        user_id: userId,
        text,
        mood
      })
    })
  },

  getEntries: async (userId) => {
    return apiCall(`/journal/${userId}`)
  }

}