'use client'; import { useCallback, useState } from 'react'; export function useForceUpdate() { const [, s] = useState(0); return useCallback(() => s(t => t + 1), []); }
