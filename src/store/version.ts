import { create } from 'zustand'; import { CURRENT_VERSION } from '@/lib/constants';
export const useVersion = create(() => ({ current: CURRENT_VERSION, latest: CURRENT_VERSION, hasUpdate: false, checked: true, releaseUrl: null as string | null }));
export async function checkVersion() { useVersion.setState({ checked: true, hasUpdate: false, latest: CURRENT_VERSION }); }
export default useVersion;
