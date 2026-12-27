import { Leaf } from 'lucide-react'
import Logo from './Logo'
export default function SplashScreen() { return <main className="grid min-h-screen place-items-center bg-[#f6fbf8] px-5"><div className="animate-bloom text-center"><div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mint text-emerald-800"><Leaf size={34} strokeWidth={1.5} /></div><div className="mt-7 flex justify-center"><Logo /></div><p className="mt-3 text-sm text-muted">Understand your mind. Nurture your well-being.</p></div></main> }
