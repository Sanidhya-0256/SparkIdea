// In-memory global store for mock mode
// In development, Next.js hot reloading might clear this occasionally,
// but it will persist between API calls during normal usage.

export const mockUserStore = new Map<string, any>();
export const mockIdeasStore = new Map<string, any[]>();
